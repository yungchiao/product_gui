import { defineStore } from 'pinia'
import { useRouter, Router } from 'vue-router'
import axios from '../api/axiosConfig'
import { ViewNames, viewStacks } from '../router'
import { type ErrorDetail } from '../../../../common/frontend/src/validator';
import getValidator from '../../../../common/frontend/src/validator'

let _notificationCloseTimeoutId: number = NaN

type ModelSettingAlgorithms = "LightGBM" | "Random Forest" | "Logistic Regression" | "GBT"

type ViewData = {
  // dataSetting
  trainingData: string,
  testingData: string,
  labelCol: string,
  includedFeatures: string,
  excludedFeatures: string,
  // modelSetting
  algorithms: Array<ModelSettingAlgorithms>
  generation: string,
  trainingTimeLimit: string,
  modelPeformanceRequirements: {
    auc: string,
    f1: string,
    recall: string,
    precision: string,
    acc: string
  }
  // otherSetting
  maxTypeNum: string,
  useSmote: boolean,
  isOutputVariableDistribution: boolean,
  sparkJarPackage: string,
  sparkJarRepositories: string
}

type Errors = {
  projectName: ErrorDetail
  trainingData: ErrorDetail,
  labelCol: ErrorDetail,
  trainingTimeLimit: ErrorDetail
}

type AutoMLab = {
  router: Router,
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
  isOpenDataSettingRandomCut: boolean,
  modelSettingAlgorithms: Array<{
    name: ModelSettingAlgorithms,
    labelName: "LightGBM" | "Random Forest" | "Logistic Regression" | "GBT",
    isChecked: boolean
  }>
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
    isOpenDataSettingRandomCut: true,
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
      generation: "1",
      trainingTimeLimit: "2hr",
      modelPeformanceRequirements: {
        auc: "0",
        f1: "0",
        recall: "0",
        precision: "0",
        acc: "0"
      },
      maxTypeNum: "32",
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
      trainingTimeLimit: {
        isError: false,
        errorRes: ""
      }
    }
  }),
  actions: {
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
    /**
     * 上傳先前已經產生過的 python 檔案. API 回傳檔案中的各種參數設定
     *  
     * @doc https://gitlab.com/cathay-lab-ui-team/product-gui/-/wikis/API-%E6%96%87%E4%BB%B6#dart-%E4%B8%8A%E5%82%B3-python-source-file-%E5%88%B0%E5%89%8D%E7%AB%AF%E7%B3%BB%E7%B5%B1%E6%8A%8A%E8%A8%AD%E5%AE%9A%E5%80%BC%E5%A1%AB%E5%88%B0-ui-%E4%B9%8B%E4%B8%AD%E4%BD%BF%E7%94%A8%E8%80%85%E5%BE%8C%E7%BA%8C%E5%8F%AF%E7%B7%A8%E8%BC%AF
     * @param files 
     * 
     */
    async uploadUserFile(files: any): Promise<boolean> {
      // try {
      //   console.log(`try to upload ${files}`)
      //   const res = await axios.post(`v1/tumblebug/code_snippet/upload`, files, {
      //     headers: { 'Content-Type': 'multipart/form-data' },
      //     timeout: 120 * 1000
      //   });

      //   if (res.data.result == 'ok') {
      //     console.log('OK. upload completed');
      //     const params = res.data.params;
      //     this.setAllViewData(params);
      //     return true;

      //   } else {
      //     console.log("upload failed...", res.data.reason);
      //     return false;
      //   }

      // } catch (e) {
      //   console.log("error", e)
      //   // rethrows, let the UI handle.
      //   throw e;
      // }

      return false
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
    setDataSettingRandomCut(val: boolean) {
      this.isOpenDataSettingRandomCut = val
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
    setModelSettingAlgorithmLights(val: { name: ModelSettingAlgorithms, isChecked: boolean }) {
      this.modelSettingAlgorithms.forEach(item => {
        if (item.name === val.name) {
          item.isChecked = val.isChecked
        }
      })

      val.isChecked ?
        this.viewData.algorithms.push(val.name) :
        this.viewData.algorithms = this.viewData.algorithms.filter(item => item !== val.name)
    },
    setModelSettingGeneration(val: string) {
      this.viewData.generation = val
    },
    setModelSettingTrainingTimeLimit(val: string) {
      this.viewData.trainingTimeLimit = val
      const errors = getValidator("RequiredField").validate(val);
      this.errors.trainingTimeLimit.isError = errors.length > 0;
      this.errors.trainingTimeLimit.errorRes = errors.map(v => v.errorRes).join("");
    },
    setModelSettingModelPeformanceRequirementsAUC(val: string) {
      this.viewData.modelPeformanceRequirements.auc = val
    },
    setModelSettingModelPeformanceRequirementsF1(val: string) {
      this.viewData.modelPeformanceRequirements.f1 = val
    },
    setModelSettingModelPeformanceRequirementsRecall(val: string) {
      this.viewData.modelPeformanceRequirements.recall = val
    },
    setModelSettingModelPeformanceRequirementsPrecision(val: string) {
      this.viewData.modelPeformanceRequirements.precision = val
    },
    setModelSettingModelPeformanceRequirementsACC(val: string) {
      this.viewData.modelPeformanceRequirements.acc = val
    },
    setOtherSettingMaxTypeNum(val: string) {
      this.viewData.maxTypeNum = val
    },
    setOtherSettingUseSmote(val: boolean) {
      this.viewData.useSmote = val
    },
    setOtherSettingIsOutputVariableDistribution(val: boolean) {
      this.viewData.isOutputVariableDistribution = val
    },
    setOtherSettingSparkJarPackage(val: string) {
      this.viewData.sparkJarPackage = val
    },
    setOtherSettingSparkJarRepositories(val: string) {
      this.viewData.sparkJarRepositories = val
    },
    /**
     * validates all current view data by its validators.
     */
    validateAllViewData(): void {
      this.setProjectName(this.projectName)
      this.setDataSettingTrainingData(this.viewData.trainingData)
      this.setDataSettingLabelColData(this.viewData.labelCol)
      this.modelSettingAlgorithms.forEach(item => this.setModelSettingAlgorithmLights(item))
      this.setModelSettingTrainingTimeLimit(this.viewData.trainingTimeLimit)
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
            this.errors.trainingTimeLimit
          ];
          break;
      }

      return _errors
    },
    async getDownloadFile(id: string) {
      try {
        const res = await axios.get(``, {
          responseType: "blob"
        })

        if (res.data.result !== 'failed') {
          let url = window.URL.createObjectURL(new Blob([res.data]))
          let link = document.createElement('a')
          link.style.display = 'none'
          link.href = url
          link.setAttribute('download', `aml_code_${this.projectName}_${this.sourceCodeId}.py`)

          document.body.appendChild(link)
          link.click()
        } else throw new Error(res.data.reason)
      } catch (e) {
        console.log("error", e)
      }
    },
    async generateCode() {
      try {
        const params = {}
        const payload = {}
        const res = await axios.post("", payload)

        if (res.data.result === "ok") {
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
    }
  }
})