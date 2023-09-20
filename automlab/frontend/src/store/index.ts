import { defineStore } from 'pinia'
import { useRouter, Router } from 'vue-router'
import axios from '../api/axiosConfig'
import { ViewNames, viewStacks } from '../router'
import { type ErrorDetail } from '../../../../common/frontend/src/validator';
import getValidator from '../../../../common/frontend/src/validator'
import { ListManager } from '../../../../common/frontend/src/components/userDataList'
import { type HeaderCol, type ListerItem } from '../../../../common/frontend/src/components/userDataList/type'
import { useAuthStore } from './auth';

let _notificationCloseTimeoutId: number = NaN

type TableItem = ListerItem<ListerHeaderColKeys>
type ListerHeaderColKeys = "name" | "description" | "date" | "id"

type Lister = {
  headerCols: Array<HeaderCol<ListerHeaderColKeys>>,
  sortedType: string,
  isAsc: boolean | undefined,
  searchVal: string,
  listManager: ListManager<TableItem>
}

type ModelSettingAlgorithms = "LightGBM" | "Random Forest" | "Logistic Regression" | "GBT"

type ViewData = {
  // dataSetting
  trainingData: string,
  testingData: string,
  labelCol: string,
  includedFeatures: string,
  excludedFeatures: string,
  // modelSetting
  algorithms: Array<ModelSettingAlgorithms>,
  isRandomSplitForTestingData: boolean,
  numGenerations: number,
  timeout: string,
  modelPeformanceRequirements: {
    auc: number,
    f1: number,
    recall: number,
    precision: number,
    acc: number
  }
  // otherSetting
  maxNumCategories: number,
  useSmote: boolean,
  isOutputVariableDistribution: boolean,
  sparkJarPackage: string,
  sparkJarRepositories: string
}

type Errors = {
  projectName: ErrorDetail
  trainingData: ErrorDetail,
  labelCol: ErrorDetail,
  timeout: ErrorDetail
}

type ModelSettingAlgorithmsItem = {
  name: ModelSettingAlgorithms,
  labelName: "LightGBM" | "Random Forest" | "Logistic Regression" | "GBT",
  isChecked: boolean
}

type AutoMLab = {
  router: Router,
  lister: Lister,
  tabList: Array<{ displayName: string, path: string, name: string }>,
  curTabIdx: number,
  isBackwardEnabled: boolean,
  isForwardEnabled: boolean,
  curUserStep: number,
  isNextStep: boolean,
  isNotificationVisible: boolean,
  notificationMessage: string,
  notificationType: "normal" | "alert",
  projectName: string,
  modelSettingAlgorithms: Array<ModelSettingAlgorithmsItem>
  sourceCode: string,
  sourceCodeId: string,
  isGenerateCodeSuccess: boolean,
  generateCodeFailRes: { title: string, content: string },
  viewData: ViewData,
  errors: Errors
}

export const useAutoMLabStore = defineStore('automlab', {
  state: (): AutoMLab => ({
    router: useRouter(),
    lister: {
      headerCols: [
        {
          key: "id",
          name: "ID",
          canSort: false,
          isAsc: false
        },
        {
          key: "name",
          name: "檔案名稱",
          canSort: true,
          isAsc: false
        },
        {
          key: "description",
          name: "註解",
          canSort: true,
          isAsc: false
        },
        {
          key: "date",
          name: "修改日期",
          canSort: true,
          isAsc: false
        }
      ],
      sortedType: "",
      isAsc: undefined,
      searchVal: "",
      listManager: new ListManager<TableItem>([])
    },
    tabList: [...viewStacks],
    curTabIdx: 0,
    isBackwardEnabled: true,
    isForwardEnabled: true,
    curUserStep: 1,
    isNextStep: false,
    isNotificationVisible: false,
    notificationMessage: "",
    notificationType: "normal",
    projectName: "",
    modelSettingAlgorithms: [
      {
        name: "LightGBM",
        labelName: "LightGBM",
        isChecked: true
      },
      {
        name: "Random Forest",
        labelName: "Random Forest",
        isChecked: true
      },
      {
        name: "Logistic Regression",
        labelName: "Logistic Regression",
        isChecked: true
      },
      {
        name: "GBT",
        labelName: "GBT",
        isChecked: true
      },
    ],
    sourceCode: "",
    sourceCodeId: "",
    isGenerateCodeSuccess: false,
    generateCodeFailRes: {
      title: "",
      content: ""
    },
    viewData: {
      trainingData: "",
      testingData: "",
      labelCol: "",
      includedFeatures: "",
      excludedFeatures: "",
      algorithms: [],
      isRandomSplitForTestingData: true,
      numGenerations: 1,
      timeout: "2hr",
      modelPeformanceRequirements: {
        auc: 0,
        f1: 0,
        recall: 0,
        precision: 0,
        acc: 0
      },
      maxNumCategories: 32,
      useSmote: true,
      isOutputVariableDistribution: true,
      sparkJarPackage: "com.microsoft.ml.spark:mmlspark_2.11:1.0.0-rc3",
      sparkJarRepositories: 'http://88.8.63.50:8081/repository/microsoft-azure-maven-group/, http://88.8.63.50:8081/repository/maven-public/, https://mmlspark.azureedge.net/maven'
    },
    errors: {
      projectName: {
        isError: false,
        errorRes: ""
      },
      trainingData: {
        isError: false,
        errorRes: ""
      },
      labelCol: {
        isError: false,
        errorRes: ""
      },
      timeout: {
        isError: false,
        errorRes: ""
      }
    }
  }),
  actions: {
    async refreshUserDocs():Promise<boolean>{
      const authStore = useAuthStore()
      if(authStore.hasUserDocFeature){

        try{

          await authStore.loadUserDoc();
          this.setUserDocs(authStore.displayDocs)
        }catch(err){
          this.setUserDocs([])
          return Promise.reject("unable to load user docs")
        }

      }else{
        this.setUserDocs([])
      }
      return Promise.resolve(true)

    },
    setUserDocs(collection: Array<any>) {
      this.lister.listManager.filterItems = this.lister.listManager.items = collection;
    },
    getSortResult<T>(prev: T[keyof T], next: T[keyof T]): number {
      return prev < next ? -1 : prev > next ? 1 : 0
    },
    sortByName<T>(keyName: keyof T) {
      return (prev: T, next: T) => {
        const prevName = `${prev[keyName]}`.toUpperCase()
        const nextName = `${next[keyName]}`.toUpperCase()

        return this.getSortResult<TableItem>(prevName, nextName)
      }
    },
    sortByComment<T>(keyName: keyof T) {
      return (prev: T, next: T) => {
        const prevComment = `${prev[keyName]}`.toUpperCase()
        const nextComment = `${next[keyName]}`.toUpperCase()

        return this.getSortResult<TableItem>(prevComment, nextComment)
      }
    },
    sortByAbstract<T>(keyName: keyof T) {
      return (prev: T, next: T) => {
        const prevAbstract = `${prev[keyName]}`.toUpperCase()
        const nextAbstract = `${next[keyName]}`.toUpperCase()

        return this.getSortResult<TableItem>(prevAbstract, nextAbstract)
      }
    },
    initListerSorters() {
      this.lister.listManager.addSorter("id", this.sortByName<TableItem>("id"))
      this.lister.listManager.addSorter("name", this.sortByName<TableItem>("name"))
      this.lister.listManager.addSorter("description", this.sortByComment<TableItem>("description"))
      // this.lister.listManager.addSorter("abstract", this.sortByAbstract<TableItem>("abstract"))
    },
    listerSort(col: HeaderCol<ListerHeaderColKeys>) {
      this.lister.sortedType = col.key
      this.lister.headerCols.forEach(item => {
        if (item.key === this.lister.sortedType) {
          item.isAsc = !item.isAsc
        }
      })

      this.lister.isAsc = col.isAsc
      if (this.listerItems.length > 1 && col.canSort) {
        this.lister.listManager.sortBy(col.key, col.isAsc)
      } else return
    },
    listerSearch(val: string) {
      this.lister.searchVal = val
      this.updateListerFilterItems(val)
    },
    updateListerFilterItems(val: string) {
      this.lister.listManager.filterItems = this.listerItems.filter((item: TableItem) => {
        const regexp = new RegExp(String(val), "gi")
        return (
          regexp.test(item.name) ||
          regexp.test(item.description)
        )
      })
    },
    async removeListerItem(_item: TableItem) {

      console.log(`start to delete ${_item.id}`)
      if(!_item.id) return;

      const useStore = useAuthStore()
      const isOK = await useStore.deleteUserDoc(_item.id);
      
      if(!isOK) {
        this.displayNotification(true, "alert", "刪除失敗", true, 5000)
        return;
      }

      const targetIdx = this.listerItems.findIndex(item => item.name === _item.name)
      // 刪除指定位置
      this.lister.listManager.removeItemAt(targetIdx)
      // 承上，items改變，更新filterItems
      this.updateListerFilterItems(this.lister.searchVal)
      // sort更新的filterItems
      if (this.lister.sortedType !== "" && this.lister.isAsc !== undefined) {
        this.lister.listManager.sortBy(this.lister.sortedType, this.lister.isAsc)
      }
      this.displayNotification(true, "normal", "刪除成功", true, 3000)
    },
    async downloadListerItem(index: number) {
      let item = this.lister.listManager.filterItems[index]
      if(!item) return;

      console.log(`downloading item=${item.id}`)
      const useStore = useAuthStore()
      const data:any = await useStore.downloadUserDocContent(item.id)
      console.log(`done. data=${JSON.stringify(data)}`)
      if(data.data.content.config_map.file){
        let url = window.URL.createObjectURL(new Blob([data.data.content.config_map.file]))
        let link = document.createElement('a')
        link.style.display = 'none'
        link.href = url
        link.setAttribute('download', `${item.name}`)

        document.body.appendChild(link)
        link.click()
      }

      // this.lister.listManager.downloadItem(index)
    },

    async duplicateItem(index: number){
      let item = this.lister.listManager.filterItems[index]
      if(!item) return;

      console.log(`download source item=${item.id}`)
      const useStore = useAuthStore()
      const data:any = await useStore.downloadUserDocContent(item.id)
      console.log(`done. data=${JSON.stringify(data)}`)
      if(data.data.content.config_map.file){
        let text = data.data.content.config_map.file
        // create file object from text
        let file = new File([text], `${item.name}`, {type: "text/plain;charset=utf-8"});
        let fd = new FormData();
        fd.append("file", file as Blob);
        // call upload api
        try{

          const res = await this.uploadUserFile(fd)
          if(res) 
            this.displayNotification(true, "normal", "副本建立成功", true, 3000)
          else
            this.displayNotification(true, "alert", "沒有副本", true, 5000)

        }catch(e){
          this.displayNotification(true, "alert", "部分副本內容無法顯示", true, 5000)
        }

      }else{

        this.displayNotification(true, "alert", "找不到副本", true, 5000)
      }

    },

    changeMainViewBy(displayName: string): boolean {
      let target = this.tabList.findIndex(o => o.displayName === displayName)
      if (target < 0) {
        console.log("system can not find the view.")
        return false
      }

      this.curTabIdx = target
      this.router.push({ path: `/main/${this.tabList[target].path}` })

      return true
    },
    changeViewForward(): void {
      if (this.canForward) {
        this.changeMainViewBy(this.tabList[this.curTabIdx + 1].displayName);
      }
    },
    changeViewBackword(): void {
      if (this.canBackward) {
        this.changeMainViewBy(this.tabList[this.curTabIdx - 1].displayName);
      }
    },
    changeCurUserStep(step: number) {
      this.curUserStep = step
    },
    changeIsNextStep(state: boolean) {
      this.isNextStep = state
    },
    /**
     * 
     * displays a  visual notification on the screen. it can close itself in a few seconds.
     * 
     * @param show 顯示還是隱藏
     * @param type 訊息的類型
     * @param messaeg 要顯示的訊息內文
     * @param isAutoClose 是否要自動關閉訊息
     * @param timeoutInMilliseconds 如果要自動關閉, 等待的時間長度 (milliseconds)
     * 
     */
    displayNotification(
      show: boolean,
      type: "normal" | "alert" = "normal",
      message: string = "",
      isAutoClose: boolean = false,
      timeoutInMilliseconds: number = 10000
    ): void {
      if(this.isNotificationVisible == show) {
        return;
      }

      if(!show && !isNaN(_notificationCloseTimeoutId)) {
        window.clearTimeout(_notificationCloseTimeoutId)
      }

      if(!isAutoClose && !isNaN(_notificationCloseTimeoutId)) {
        window.clearTimeout(_notificationCloseTimeoutId)
      }
      
      this.isNotificationVisible = show;
      this.notificationMessage = message;
      this.notificationType = type;

      if(isAutoClose && show){
        _notificationCloseTimeoutId = window.setTimeout(() => {
          this.isNotificationVisible = false;
        }, timeoutInMilliseconds);
      }
    },
    setAllViewData(kv: { [k: string]: any }) {
      const dataTransformer = (val: string): Array<string> => JSON.parse(val.replace(/'/g, '"'))

      this.setProjectName(kv["APP_NAME"])
      this.setDataSettingTestData(kv["DATASET_TEST"])
      this.setDataSettingTrainingData(kv["DATASET_TRAINING"])
      this.setOtherSettingUseSmote(kv["ENABLE_SMOTE"])
      this.setDataSettingExcludedFeatures(kv["EXCLUDED_FEATURE_COLUMNS"])
      this.setDataSettingIncludedFeatures(kv["FEATURE_COLUMNS"])
      this.setOtherSettingIsOutputVariableDistribution(kv["IS_AUTOVISUALIZATION"])
      this.setDataSettingLabelColData(kv["LABEL_COLUMN"])
      this.setOtherSettingMaxNumCategories(kv["MAX_CATEGORIES_THRESHOLD"])
      this.setModelSettingNumGenerations(kv["MAX_GENERATION"])
      this.viewData.algorithms = []
      let models = String(kv["MODELS_TO_RUN"]).split(',')
      const algoKeys = new Map([ ["logistic_regression", "Logistic Regression"], ["lightgbm", "LightGBM"], ["random_forest", "Random Forest"], ["gradient_boosted_tree", "GBT"] ])
      models = models.map( (v, i, _) => algoKeys.get(v)!)
      this.modelSettingAlgorithms.forEach((item: ModelSettingAlgorithmsItem) => {
        const hasModel = models.includes(item.name)
        this.setModelSettingAlgorithms({ name: item.name, isChecked: hasModel })
      })
      this.setDataSettingSplitForTestingData(kv["SPLIT_TRAINING_DATA_AS_TEST"])
      this.setSparkJarPackage(kv["mmlspark_version_string"])
      this.setSparkJarRepositories(kv["mmlspark_repositories"].replaceAll(/\s/g, ''))
      this.setModelSettingModelPeformanceRequirementsACC(kv["threshold_acc"])
      this.setModelSettingModelPeformanceRequirementsAUC(kv["threshold_auc"])
      this.setModelSettingModelPeformanceRequirementsF1(kv["threshold_f1"])
      this.setModelSettingModelPeformanceRequirementsPrecision(kv["threshold_precision"])
      this.setModelSettingModelPeformanceRequirementsRecall(kv["threshold_recall"])
      this.setModelSettingTimeout(kv["user_timeout"])
    },
    /**
     * 上傳先前已經產生過的 python 檔案. API 回傳檔案中的各種參數設定
     *  
     * @doc https://gitlab.com/cathay-lab-ui-team/product-gui/-/wikis/API-%E6%96%87%E4%BB%B6#dart-%E4%B8%8A%E5%82%B3-python-source-file-%E5%88%B0%E5%89%8D%E7%AB%AF%E7%B3%BB%E7%B5%B1%E6%8A%8A%E8%A8%AD%E5%AE%9A%E5%80%BC%E5%A1%AB%E5%88%B0-ui-%E4%B9%8B%E4%B8%AD%E4%BD%BF%E7%94%A8%E8%80%85%E5%BE%8C%E7%BA%8C%E5%8F%AF%E7%B7%A8%E8%BC%AF
     * @param files 
     * 
     */
    async uploadUserFile(files: any): Promise<boolean> {
      try {
        console.log(`try to upload ${files}`)
        const res = await axios.post(`v1/automlab/code_snippet/upload`, files, {
          headers: { 'Content-Type': 'multipart/form-data' },
          timeout: 120 * 1000
        });

        if (res.data.result == 'ok') {
          console.log('OK. upload completed');
          const params = res.data.params;
          console.log("params", params)
          this.setAllViewData(params);
          return true;

        } else {
          console.log("upload failed...", res.data.reason);
          return false;
        }

      } catch (e) {
        console.error("error while set all view data from params", e)
        // rethrows, let the UI handle.
        throw e;
      }
    },
    setProjectName(name: string) {
      this.projectName = name;
      const errors = getValidator("ProjectName").validate(this.projectName);
      this.errors.projectName.isError = errors.length > 0;
      this.errors.projectName.errorRes = errors.map(v => v.errorRes).join(",");
    },
    setDataSettingTrainingData(val: string) {
      this.viewData.trainingData = val;
      const errors = getValidator("RequiredField").validate(val);
      this.errors.trainingData.isError = errors.length > 0;
      this.errors.trainingData.errorRes = errors.map(v => v.errorRes).join("");
    },
    setDataSettingSplitForTestingData(val: boolean) {
      this.viewData.isRandomSplitForTestingData = val
    },
    setDataSettingTestData(val: string) {
      this.viewData.testingData = val
    },
    setDataSettingLabelColData(val: string) {
      this.viewData.labelCol = val
      const errors = getValidator("RequiredField").validate(val);
      this.errors.labelCol.isError = errors.length > 0;
      this.errors.labelCol.errorRes = errors.map(v => v.errorRes).join("");
    },
    setDataSettingIncludedFeatures(val: string) {
      this.viewData.includedFeatures = val
    },
    setDataSettingExcludedFeatures(val: string) {
      this.viewData.excludedFeatures = val
    },
    setModelSettingAlgorithms(val: { name: ModelSettingAlgorithms, isChecked: boolean }) {
      this.modelSettingAlgorithms.forEach(item => {
        if (item.name === val.name) {
          item.isChecked = val.isChecked
        }
      })

      val.isChecked ?
        this.viewData.algorithms.push(val.name) :
        this.viewData.algorithms = this.viewData.algorithms.filter(item => item !== val.name)
    },
    setModelSettingNumGenerations(val: string) {
      this.viewData.numGenerations = Number(val)
    },
    setModelSettingTimeout(val: string) {
      this.viewData.timeout = val
      const errors = getValidator("RequiredField").validate(val);
      this.errors.timeout.isError = errors.length > 0;
      this.errors.timeout.errorRes = errors.map(v => v.errorRes).join("");
    },
    setModelSettingModelPeformanceRequirementsAUC(val: string) {
      this.viewData.modelPeformanceRequirements.auc = Number(val)
    },
    setModelSettingModelPeformanceRequirementsF1(val: string) {
      this.viewData.modelPeformanceRequirements.f1 = Number(val)
    },
    setModelSettingModelPeformanceRequirementsRecall(val: string) {
      this.viewData.modelPeformanceRequirements.recall = Number(val)
    },
    setModelSettingModelPeformanceRequirementsPrecision(val: string) {
      this.viewData.modelPeformanceRequirements.precision = Number(val)
    },
    setModelSettingModelPeformanceRequirementsACC(val: string) {
      this.viewData.modelPeformanceRequirements.acc = Number(val)
    },
    setOtherSettingMaxNumCategories(val: string) {
      this.viewData.maxNumCategories = Number(val)
    },
    setOtherSettingUseSmote(val: boolean) {
      this.viewData.useSmote = val
    },
    setOtherSettingIsOutputVariableDistribution(val: boolean) {
      this.viewData.isOutputVariableDistribution = val
    },
    setSparkJarPackage(val: string) {
      this.viewData.sparkJarPackage = val
    },
    setSparkJarRepositories(val: string) {
      this.viewData.sparkJarRepositories = val
    },
    /**
     * validates all current view data by its validators.
     */
    validateAllViewData(): void {
      this.setProjectName(this.projectName)
      this.setDataSettingTrainingData(this.viewData.trainingData)
      this.setDataSettingLabelColData(this.viewData.labelCol)
      this.modelSettingAlgorithms.forEach(item => this.setModelSettingAlgorithms(item))
      this.setModelSettingTimeout(this.viewData.timeout)
    },
    getViewErrorsByName(viewName: ViewNames): Array<ErrorDetail> {
      let _errors: Array<ErrorDetail> = [];

      switch (viewName) {
        case "projectSetting":
          _errors = [this.errors.projectName];
          break;

        case "dataSetting":
          _errors = [
            this.errors.trainingData,
            this.errors.labelCol
          ];
          break;

        case "modelSetting":
          _errors = [
            {
              isError: this.viewData.algorithms.length === 0,
              errorRes: ""
            },
            this.errors.timeout
          ];
          break;
      }

      return _errors
    },
    async getDownloadFile(id: string) {
      try {
        const res = await axios.get(`v1/automlab/code_snippet/${id}`, {
          responseType: "blob"
        })

        if (res.data.result !== 'failed') {
          let url = window.URL.createObjectURL(new Blob([res.data]))
          let link = document.createElement('a')
          link.style.display = 'none'
          link.href = url
          link.setAttribute('download', `${id}`)

          document.body.appendChild(link)
          link.click()
        } else throw new Error(res.data.reason)
      } catch (e) {
        console.log("error", e)
      }
    },
    async generateCode() {
      try {
        const {
          trainingData,
          testingData,
          labelCol,
          includedFeatures,
          excludedFeatures,
          algorithms,
          isRandomSplitForTestingData,
          numGenerations,
          timeout,
          modelPeformanceRequirements,
          maxNumCategories,
          useSmote,
          isOutputVariableDistribution,
          sparkJarPackage,
          sparkJarRepositories
        } = this.viewData

        const params = {
          project_name: this.projectName,
          training_data: trainingData,
          test_data: testingData,
          is_random_split: isRandomSplitForTestingData,
          label_column: labelCol,
          feature_columns: includedFeatures.trim() == "" ? [] : includedFeatures.replaceAll(/\s/g, '').split(","),
          excluded_feature_columns: excludedFeatures.trim() == "" ? [] : excludedFeatures.replaceAll(/\s/g, '').split(","),
          models_to_run: algorithms,
          mmlspark_version_string: sparkJarPackage,
          mmlspark_repos: sparkJarRepositories.trim() == "" ? [] : sparkJarRepositories.replaceAll(/\s/g, '').split(","),
          num_generations: numGenerations,
          timeout: timeout,
          performance_threshold: modelPeformanceRequirements,
          num_max_categories: maxNumCategories,
          enable_smote: useSmote,
          enable_autovisualization: isOutputVariableDistribution
        }

        const payload = {
          product: {
            name: "automlab",
            version: "1"
          },
          action: "code generation",
          params: params
        }
        console.log("payload", payload)

        const res = await axios.post("v1/automlab/code_snippet", payload)

        if (res.data.result === "ok") {
          console.log("data", res.data)
          this.sourceCode = res.data.code
          this.sourceCodeId = res.data.snippet_id
          this.isGenerateCodeSuccess = true
        } else throw new Error(res.data.reason)
      } catch (e: any) {
        this.generateCodeFailRes.title = "設定錯誤"
        this.generateCodeFailRes.content = "我們檢查到有些欄位似乎不合理，請檢查看看"
        this.isGenerateCodeSuccess = false
        console.log("error", e)
      }
    },
    /**
     * 重設 Ui Tab 狀態與正在使用的 view. 
     */
    resetAndNavigateToHome():void {
      while(this.canBackward){
        this.changeViewBackword()
      }
      this.changeCurUserStep(1)

    }
  },
  getters: {
    /**
     * 是否可以往後一個 view
     */
    canBackward(): boolean {
      return this.isBackwardEnabled && this.curTabIdx > 0
    },
    /**
     * 是否可以往前一個 view
     * @param state main view state object
     */
    canForward(): boolean {
      return this.isForwardEnabled && this.curTabIdx < this.tabList.length - 1
    },
    currentViewName(): ViewNames {
      return this.tabList[this.curTabIdx].name as ViewNames
    },
    currentViewDisplayName(): string {
      return this.tabList[this.curTabIdx].displayName
    },
    listerItems(): Array<TableItem> {
      return this.lister.listManager.items as Array<TableItem>
    },
    listerfilterItems(): Array<TableItem> {
      return this.lister.listManager.filterItems as Array<TableItem>
    }
  }
})
