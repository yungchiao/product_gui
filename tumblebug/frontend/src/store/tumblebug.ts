import { defineStore } from 'pinia'
import axios from '../api/axiosConfig'
import { ViewNames, viewStacks } from '../router'
import { useRouter, Router } from 'vue-router'
import getValidator, { type NumberRange } from '../../../../common/frontend/src/validator'
import { type ErrorDetail } from '../../../../common/frontend/src/validator';
import { ListManager } from '../../../../common/frontend/src/components/userDataList'
import { type HeaderCol, type ListerItem } from '../../../../common/frontend/src/components/userDataList/type'
import { useAuthStore } from './auth'

let _notificationCloseTimeoutId:number = NaN;

type TableItem = ListerItem<ListerHeaderColKeys>
type ListerHeaderColKeys = "id" | "name" | "description" | "date"

type Lister = {
  headerCols: Array<HeaderCol<ListerHeaderColKeys>>,
  sortedType: string,
  isAsc: boolean | undefined,
  searchVal: string,
  listManager: ListManager<TableItem>
}

type ViewData = {
  // spark
  sparkDynamicalAllocation: boolean,
  sparkCpuCoreNum: number,
  sparkRamDriver: string,
  sparkMasterUrl: string,
  sparkExecutors: number,
  sparkCpuCoreExecutor: number,
  sparkRamExecutor: string,
  // labelTable
  labelTableName: string,
  labelTargetColumnName: string,
  labelTimeColName: string
  labelFieldName: string
  labelRate: number,
  labelPositiveRate: number,
  // featureTable
  featureDatabase: string,
  featureIncluded: string,
  featureExcluded: string,
  featureMaxNum: number,
  featureDateType: number,
  featureTimeType: number,
  featureNumericalType: number,
  featureBooleanType: number,
  featureCateogrical: number,
  featureNumDistinctCount: number,
  featureDistinctRate: number,
  modelOutputPath: string,
  // alogrithm
  algorithmMinSu: number,

  // profilng
  profilingIsEnabled: boolean,
  profilingRefTables: string,
  profilingTablePrefix: string,
  profilingIsCollectinNewProfiles: boolean,
  profilingOutputTableSuffix: string,
  profilingOutputDbName: string,

  // keyTable
  keyTableName: string,
  keyIdCol: string
  keyTimeCol: string
}


type Errors = {
  sparkRamDriver: ErrorDetail,
  sparkRamExecutor: ErrorDetail,
  sparkCpuCoreNum: ErrorDetail,
  sparkMasterUrl: ErrorDetail,
  sparkExecutors: ErrorDetail,
  sparkCpuCoreExecutor: ErrorDetail,
  labelTableName: ErrorDetail,
  labelColName: ErrorDetail,
  labelTimeColName: ErrorDetail,
  labelTargetColName: ErrorDetail,
  labelFieldName: ErrorDetail,
  labelRate: ErrorDetail,
  labelPositiveRate: ErrorDetail,
  featureDatabase: ErrorDetail,
  modelOutputPath: ErrorDetail,
  featureIncluded: ErrorDetail,
  featureExcluded: ErrorDetail,
  featureMaxNum: ErrorDetail,
  featureDateType: ErrorDetail,
  featureTimeType: ErrorDetail,
  featureNumericalType: ErrorDetail,
  featureBooleanType: ErrorDetail,
  featureCategoricalType: ErrorDetail,
  featureCategoricalDistinctCount: ErrorDetail,
  featureCategoricalDistinctRate: ErrorDetail,
  algorithmMinSu: ErrorDetail,
  profilingIsEnabled: ErrorDetail,
  profilingRefTables: ErrorDetail,
  profilingTablePrefix: ErrorDetail,
  profilingIsCollectinNewProfiles: ErrorDetail,
  profilingOutputTableSuffix: ErrorDetail,
  profilingOutputDbName: ErrorDetail,
  keyTableName: ErrorDetail,
  keyIdCol: ErrorDetail,
  keyTimeCol: ErrorDetail,
  projectName: ErrorDetail
}


type Tumblebug = {
  lister: Lister,
  generateCodeFailRes: {
    title: string,
    content: string
  },
  isGenerateCodeSuccess: boolean,
  projectName: string,
  curTabIdx: number,
  curUserStep: number,
  isNextStep: boolean,
  sourceCode: string,
  sourceCodeId: string,
  errorTableIndices: Array<number>,
  tabList: Array<{ displayName: string, path: string, name: string }>,
  router: Router,
  viewData: ViewData,
  errors: Errors,
  isBackwardEnabled: boolean,
  isForwardEnabled: boolean,
  isNotificationVisible: boolean,
  notificationMessage: string,
  notificationType: "normal" | "alert"
}

export const useTumblebugStore = defineStore('tumblebug', {
  state: (): Tumblebug => ({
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
          canSort: false
        }
      ],
      sortedType: "",
      isAsc: undefined,
      searchVal: "",
      listManager: new ListManager<TableItem>([])
    },
    generateCodeFailRes: {
      title: "",
      content: ""
    },
    isGenerateCodeSuccess: false,
    projectName: "",
    curTabIdx: 0,
    curUserStep: 1,
    isNextStep: false,
    sourceCode: "",
    sourceCodeId: "",
    tabList: [...viewStacks],
    router: useRouter(),
    errorTableIndices: [],
    viewData: {
      // spark
      sparkDynamicalAllocation: true,
      sparkCpuCoreNum: 2,
      sparkRamDriver: "16g",
      sparkMasterUrl: "yarn",
      sparkExecutors: 6,
      sparkCpuCoreExecutor: 5,
      sparkRamExecutor: "40g",
      // labelTable
      labelTableName: "",
      labelTargetColumnName: "",
      labelTimeColName: "",
      labelFieldName: "label",
      labelRate: 0.1,
      labelPositiveRate: 0.5,
      // featureTable
      featureDatabase: "",
      featureIncluded: "",
      featureExcluded: "",
      featureMaxNum: 7,
      featureDateType: 0.90,
      featureTimeType: 0.90,
      featureNumericalType: 0.90,
      featureBooleanType: 0.90,
      featureCateogrical: 0.90,
      featureNumDistinctCount: 50,
      featureDistinctRate: 0.5,
      modelOutputPath: "",
      // algorithm
      algorithmMinSu: 0.01,
      // profiling
      profilingIsEnabled: true,
      profilingRefTables: "",
      profilingTablePrefix: "tb_profiling",
      profilingIsCollectinNewProfiles: true,
      profilingOutputTableSuffix: "my_profiling_test",
      profilingOutputDbName: "",
      // keyTable
      keyTableName: "",
      keyIdCol: "",
      keyTimeCol: ""
    },
    errors: {
      sparkRamDriver: {
        isError: false,
        errorRes: ""
      },
      sparkRamExecutor: {
        isError: false,
        errorRes: ""
      },
      sparkCpuCoreNum: {
        isError: false,
        errorRes: ""
      },
      sparkMasterUrl: {
        isError: false,
        errorRes: ""
      },
      sparkExecutors: {
        isError: false,
        errorRes: ""
      },
      sparkCpuCoreExecutor: {
        isError: false,
        errorRes: ""
      },
      labelTableName: {
        isError: false,
        errorRes: ""
      },
      labelColName: {
        isError: false,
        errorRes: ""
      },
      labelTimeColName: {
        isError: false,
        errorRes: ""
      },
      labelTargetColName: {
        isError: false,
        errorRes: ""
      },
      labelFieldName: {
        isError: false,
        errorRes: ""
      },
      labelRate: {
        isError: false,
        errorRes: ""
      },
      labelPositiveRate: {
        isError: false,
        errorRes: ""
      },
      featureDatabase: {
        isError: false,
        errorRes: ""
      },
      featureIncluded: {
        isError: false,
        errorRes: ""
      },
      featureExcluded: {
        isError: false,
        errorRes: ""
      },
      featureMaxNum: {
        isError: false,
        errorRes: ""
      },
      featureDateType: {
        isError: false,
        errorRes: ""
      },
      featureTimeType: {
        isError: false,
        errorRes: ""
      },
      featureNumericalType: {
        isError: false,
        errorRes: ""
      },
      featureBooleanType: {
        isError: false,
        errorRes: ""
      },
      featureCategoricalType: {
        isError: false,
        errorRes: ""
      },
      featureCategoricalDistinctCount: {
        isError: false,
        errorRes: ""
      },
      featureCategoricalDistinctRate: {
        isError: false,
        errorRes: ""
      },
      algorithmMinSu: {
        isError: false,
        errorRes: ""
      },
      profilingIsEnabled: {
        isError: false,
        errorRes: ""
      },
      profilingRefTables: {
        isError: false,
        errorRes: ""
      },
      profilingTablePrefix: {
        isError: false,
        errorRes: ""
      },
      profilingIsCollectinNewProfiles: {
        isError: false,
        errorRes: ""
      },
      profilingOutputTableSuffix: {
        isError: false,
        errorRes: ""
      },
      profilingOutputDbName: {
        isError: false,
        errorRes: ""
      },
      keyTableName: {
        isError: false,
        errorRes: ""
      },
      keyIdCol: {
        isError: false,
        errorRes: ""
      },
      keyTimeCol: {
        isError: false,
        errorRes: ""
      },
      projectName: {
        isError: false,
        errorRes: ""
      },
      modelOutputPath: {
        isError: false,
        errorRes: ""
      }
    },

    isBackwardEnabled: true,
    isForwardEnabled: true,
    isNotificationVisible: false,
    notificationMessage: "",
    notificationType: "normal"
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
        // let fd = new FormData();
        // fd.append("file", file as Blob);
        // call upload api
        try{

          const res = await this.uploadUserFile(file)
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
    //#region setters

    /**
     * project name 變動. 要檢驗
     */
    setProjectName(name: string) {
      this.projectName = name;
      const errors = getValidator("ProjectName").validate(this.projectName);
      this.errors.projectName.isError = errors.length > 0;
      this.errors.projectName.errorRes = errors.map((v, i, _) => v.errorRes).join(",");
    },
    changeCurTabIdx(idx: number) {
      this.curTabIdx = idx
    },
    changeCurUserStep(step: number) {
      this.curUserStep = step
    },
    changeIsNextStep(state: boolean) {
      this.isNextStep = state
    },
    clearErrorTableIndices() {
      this.errorTableIndices = []
    },
    setErrorTableIndex(idx: number) {
      this.errorTableIndices.push(idx)
    },
    setSparkDynamicalAllocation(val: boolean) {
      this.viewData.sparkDynamicalAllocation = val;
    },
    setSparkCpuCoreNum(val: number) {
      this.viewData.sparkCpuCoreNum = val;
      const r: NumberRange = { min: 1, max: 255 };
      const errors = getValidator("CpuCoreNumber", r).validate(val);
      this.errors.sparkCpuCoreNum.isError = errors.length > 0;
      this.errors.sparkCpuCoreNum.errorRes = errors.map((v, i, _) => v.errorRes).join(",");
    },
    setSparkMasterUrl(val: string) {
      this.viewData.sparkMasterUrl = val;
      const errors = getValidator("RequiredField").validate(this.viewData.sparkMasterUrl);
      this.errors.sparkMasterUrl.isError = errors.length > 0;
      this.errors.sparkMasterUrl.errorRes = errors.map((v, i, _) => v.errorRes).join("");
    },
    setSparkExecutors(val: number) {
      this.viewData.sparkExecutors = val;
      const r: NumberRange = { min: 1, max: 255 };
      const errors = getValidator("NumExecutors", r).validate(val);
      this.errors.sparkExecutors.isError = errors.length > 0;
      this.errors.sparkExecutors.errorRes = errors.map((v, i, _) => v.errorRes).join(",");
    },
    setSparkCpuCoreExecutor(val: number) {
      this.viewData.sparkCpuCoreExecutor = val;
      const r: NumberRange = { min: 1, max: 255 };
      const errors = getValidator("CpuCoreNumber", r).validate(val);
      this.errors.sparkCpuCoreExecutor.isError = errors.length > 0;
      this.errors.sparkCpuCoreExecutor.errorRes = errors.map((v, i, _) => v.errorRes).join(",");
    },
    setSparkRamDriver(val: string) {
      this.viewData.sparkRamDriver = val;
      const errors = getValidator("SparkRamDriver").validate(val);
      this.errors.sparkRamDriver.isError = errors.length > 0;
      this.errors.sparkRamDriver.errorRes = errors.map((e) => e.errorRes).join(",");
    },
    setSparkRamExecutor(val: string) {
      this.viewData.sparkRamExecutor = val;
      const errors = getValidator("SparkRamExecutor").validate(val);
      this.errors.sparkRamExecutor.isError = errors.length > 0;
      this.errors.sparkRamExecutor.errorRes = errors.map((e) => e.errorRes).join(",");
    },
    setLabelTableName(val: string) {
      //console.debug(`setLabelTableName = ${val}`);
      this.viewData.labelTableName = val;
      const errors = getValidator("LabelTableName").validate(val);
      this.errors.labelTableName.isError = errors.length > 0;
      this.errors.labelTableName.errorRes = errors.map((e) => e.errorRes).join(",");

      // 兩個欄位是同步的
      this.setKeyTableName(val);

    },
    setLabelTargetColumnName(val: string) {
      this.viewData.labelTargetColumnName = val;
      const errors = getValidator("LabelColName").validate(val).concat(
        getValidator("RequiredField").validate(val)
      );

      this.errors.labelTargetColName.isError = errors.length > 0;
      this.errors.labelTargetColName.errorRes = errors.map((e) => e.errorRes).join(",")

      // 兩個欄位是同步的
      this.setKeyIdCol(val);
    },
    setLabelTimeColName(val: string) {
      this.viewData.labelTimeColName = val;
      const errors = getValidator("LabelTimeColName").validate(val).concat(
        getValidator("RequiredField").validate(val)
      );
      this.errors.labelTimeColName.isError = errors.length > 0;
      this.errors.labelTimeColName.errorRes = errors.map((e) => e.errorRes).join(",");

      // 兩個欄位是同步的
      this.setKeyTimeCol(val);
    },
    setLabelFieldName(val: string) {
      this.viewData.labelFieldName = val;
      const errors = getValidator("LabelFieldName").validate(val).concat(
        getValidator("RequiredField").validate(val)
      );
      this.errors.labelFieldName.isError = errors.length > 0;
      this.errors.labelFieldName.errorRes = errors.map((e) => e.errorRes).join(",");
    },
    setLabelRate(val: number) {
      this.viewData.labelRate = val;
      const errors = getValidator("NumberRange", { min: 0.01, max: 1 }).validate(val);
      this.errors.labelRate.isError = errors.length > 0;
      this.errors.labelRate.errorRes = errors.map((e) => e.errorRes).join(",");
    },
    setLabelPositiveRate(val: number) {
      this.viewData.labelPositiveRate = val
      const errors = getValidator("NumberRange", { min: 0, max: 1 }).validate(val);
      this.errors.labelPositiveRate.isError = errors.length > 0;
      this.errors.labelPositiveRate.errorRes = errors.map((e) => e.errorRes).join(",");
    },
    setFeatureDatabase(val: string) {
      this.viewData.featureDatabase = val;
      let errors = getValidator("FeatureDatabase").validate(val).concat(
        getValidator("RequiredField").validate(val)
      );

      if(errors.length > 0 ){
        this.errors.featureDatabase.isError = errors.length > 0;
        this.errors.featureDatabase.errorRes = errors.map((e) => e.errorRes).join(",");
        return;
      }

      const mutualExclusiveValidator = getValidator("MutualExclusiveColumnName");
      const featurErrors = mutualExclusiveValidator.validate({
        dbs: this.viewData.featureDatabase,
        included: this.viewData.featureIncluded,
        excluded: this.viewData.featureExcluded
      })

      const errorsDb = featurErrors.length > 0 ? featurErrors[0] : null;

      this.errors.featureDatabase.isError = errorsDb!.isError;
      this.errors.featureDatabase.errorRes = errorsDb!.errorRes;

      // 以 database 的設定為主要參考，其他 table 欄位都要更新
      this.setFeatureIncluded(this.viewData.featureIncluded);
      this.setFeatureExcluded(this.viewData.featureExcluded);
    },
    setFeatureIncluded(val: string) {
      this.viewData.featureIncluded = val;
      let errors = getValidator("FeatureIncluded").validate(val);

      if(errors.length > 0 ){
        // 為了讓錯誤訊息少一點, 所以先 return
        this.errors.featureIncluded.isError = errors.length > 0;
        this.errors.featureIncluded.errorRes = errors.map((e) => e.errorRes).join(",");
        return;
      }

      const mutualExclusiveValidator = getValidator("MutualExclusiveColumnName");
      const featureErrors = mutualExclusiveValidator.validate({
        dbs: this.viewData.featureDatabase,
        included: this.viewData.featureIncluded,
        excluded: this.viewData.featureExcluded
      })

      const errorsIncludedTables = featureErrors.length > 0 ? featureErrors[1] : null;
      if(errorsIncludedTables?.isError){
        errors.push(errorsIncludedTables);
      }

      this.errors.featureIncluded.isError = errors.length > 0;
      this.errors.featureIncluded.errorRes = errors.map((e) => e.errorRes).join(",");

      // excluded table 的驗證結果需要更新 
      this.setFeatureExcluded(this.viewData.featureExcluded);
    },

    setFeatureExcluded(val: string) {
      this.viewData.featureExcluded = val;
      let errors = getValidator("FeatureExcluded").validate(val);
      if(errors.length > 0){
        // 為了讓錯誤訊息少一點, 所以先 return
        this.errors.featureExcluded.isError = errors.length > 0;  
        this.errors.featureExcluded.errorRes = errors.map((e) => e.errorRes).join(",");
        return;
      }

      const mutualExclusiveValidator = getValidator("MutualExclusiveColumnName");
      const featureErrors = mutualExclusiveValidator.validate({
        dbs: this.viewData.featureDatabase,
        included: this.viewData.featureIncluded,
        excluded: this.viewData.featureExcluded
      })

      const errorsExclued = featureErrors.length > 0 ? featureErrors[2] : null;
      if(errorsExclued?.isError){
        errors.push(errorsExclued);
      }

      this.errors.featureExcluded.isError = errors.length > 0;
      this.errors.featureExcluded.errorRes = errors.map((e) => e.errorRes).join(",");
    },

    setModelOutputPath(val: string){
      this.viewData.modelOutputPath = val;
      // TODO: dir path validator
      this.errors.modelOutputPath.errorRes = "";
      this.errors.modelOutputPath.isError = false;

    },

    setFeatureMaxNum(val: number) {

      // TODO: rename  setMaxNumDatatables
      this.viewData.featureMaxNum = val;
      const errors = getValidator("NumberRange", { min: 1, max: 100 }).validate(val);
      this.errors.featureMaxNum.isError = errors.length > 0;
      this.errors.featureMaxNum.errorRes = errors.map((e) => e.errorRes).join(",");
    },
    setFeatureDateType(val: number) {
      this.viewData.featureDateType = val;
      const errors = getValidator("NumberRange", { min: 0.01, max: 1 }).validate(val);
      this.errors.featureDateType.isError = errors.length > 0;
      this.errors.featureDateType.errorRes = errors.map((e) => e.errorRes).join(",");
    },
    setFeatureTimeType(val: number) {
      this.viewData.featureTimeType = val;
      const errors = getValidator("NumberRange", { min: 0.01, max: 1 }).validate(val);
      this.errors.featureTimeType.isError = errors.length > 0;
      this.errors.featureTimeType.errorRes = errors.map((e) => e.errorRes).join(",");
    },
    setFeatureNumericalType(val: number) {
      this.viewData.featureNumericalType = val;
      const errors = getValidator("NumberRange", { min: 0.01, max: 1 }).validate(val);
      this.errors.featureNumericalType.isError = errors.length > 0;
      this.errors.featureNumericalType.errorRes = errors.map((e) => e.errorRes).join(",");
    },
    setFeatureBooleanType(val: number) {
      this.viewData.featureBooleanType = val;
      const errors = getValidator("NumberRange", { min: 0.01, max: 1 }).validate(val);
      this.errors.featureBooleanType.isError = errors.length > 0;
      this.errors.featureBooleanType.errorRes = errors.map((e) => e.errorRes).join(",");
    },
    setFeatureCateogricalType(val: number) {
      this.viewData.featureCateogrical = val;
      const errors = getValidator("NumberRange", { min: 0.01, max: 1 }).validate(val);
      this.errors.featureCategoricalType.isError = errors.length > 0;
      this.errors.featureCategoricalType.errorRes = errors.map((e) => e.errorRes).join(",");
    },
    setFeatureNumDistinctCount(val: number) {
      this.viewData.featureNumDistinctCount = val;
      const errors = getValidator("NumberRange", { min: 2, max: 100 }).validate(val);
      this.errors.featureCategoricalDistinctCount.isError = errors.length > 0;
      this.errors.featureCategoricalDistinctCount.errorRes = errors.map((e) => e.errorRes).join(",");
    },
    setFeatureDistinctRate(val: number) {
      this.viewData.featureDistinctRate = val;
      const errors = getValidator("NumberRange", { min: 0.01, max: 1 }).validate(val);
      this.errors.featureCategoricalDistinctRate.isError = errors.length > 0;
      this.errors.featureCategoricalDistinctRate.errorRes = errors.map((e) => e.errorRes).join(",");
    },

    setAlgorithmMinSu(val: number) {
      this.viewData.algorithmMinSu = val;
      const errors = getValidator("NumberRange", { min: 0.01, max: 1 }).validate(val);
      this.errors.algorithmMinSu.isError = errors.length > 0;
      this.errors.algorithmMinSu.errorRes = errors.map((e) => e.errorRes).join(",");
    },

    setKeyTableName(val: string) {
      this.viewData.keyTableName = val;
      const errors = getValidator("KeyTableName").validate(val).concat(
        getValidator("RequiredField").validate(val)
      );

      this.errors.keyTableName.isError = errors.length > 0;
      this.errors.keyTableName.errorRes = errors.map((e) => e.errorRes).join(',');
    },
    setKeyIdCol(val: string) {
      this.viewData.keyIdCol = val;
      const errors = getValidator("KeyIdCol").validate(val).concat(
        getValidator("RequiredField").validate(val)
      );
      this.errors.keyIdCol.isError = errors.length > 0;
      this.errors.keyIdCol.errorRes = errors.map((e) => e.errorRes).join(',');
    },
    setKeyTimeCol(val: string) {
      this.viewData.keyTimeCol = val;
      const errors = getValidator("KeyTimeCol").validate(val).concat(
        getValidator("RequiredField").validate(val)
      );
      this.errors.keyTimeCol.isError = errors.length > 0;
      this.errors.keyTimeCol.errorRes = errors.map((e) => e.errorRes).join(',');
    },
    // #region -- setErrors (will remove)
    setSparkRamDriverError(val: boolean) {
      this.errors.sparkRamDriver.isError = val
    },
    setSparkRamExecutorError(val: boolean) {
      this.errors.sparkRamExecutor.isError = val
    },
    setSparkCpuCoreNumError(val: boolean) {
      this.errors.sparkCpuCoreNum.isError = val
    },
    setSparkExecutorsError(val: boolean) {
      this.errors.sparkExecutors.isError = val
    },
    setSparkCpuCoreExecutorError(val: boolean) {
      this.errors.sparkCpuCoreExecutor.isError = val
    },
    setLabelTableNameError(val: boolean) {
      this.errors.labelTableName.isError = val
    },
    setLabelColNameError(val: boolean) {
      this.errors.labelColName.isError = val
    },
    setLabelTimeColNameError(val: boolean) {
      this.errors.labelTimeColName.isError = val
    },
    setLabelFieldNameError(val: boolean) {
      this.errors.labelFieldName.isError = val
    },
    setLabelRateError(val: boolean) {
      this.errors.labelRate.isError = val
    },
    setLabelPositiveRateError(val: boolean) {
      this.errors.labelPositiveRate.isError = val
    },
    setFeatureDatabaseError(val: boolean) {
      this.errors.featureDatabase.isError = val
    },
    setFeatureIncludedError(val: boolean) {
      this.errors.featureIncluded.isError = val
    },
    setFeatureExcludedError(val: boolean) {
      this.errors.featureExcluded.isError = val
    },
    setFeatureMaxNumError(val: boolean) {
      this.errors.featureMaxNum.isError = val
    },
    setFeatureDateTypeError(val: boolean) {
      this.errors.featureDateType.isError = val
    },
    setFeatureTimeTypeError(val: boolean) {
      this.errors.featureTimeType.isError = val
    },
    setFeatureNumericalTypeError(val: boolean) {
      this.errors.featureNumericalType.isError = val
    },
    setFeatureBooleanTypeError(val: boolean) {
      this.errors.featureBooleanType.isError = val
    },
    setFeatureCategoricalTypeError(val: boolean) {
      this.errors.featureCategoricalType.isError = val
    },
    setFeatureNumDistinctCountError(val: boolean) {
      this.errors.featureCategoricalDistinctCount.isError = val
    },
    setFeatureDistinctTypeError(val: boolean) {
      this.errors.featureCategoricalDistinctRate.isError = val
    },
    setKeyTableNameError(val: boolean) {
      this.errors.keyTableName.isError = val
    },
    setKeyIdColError(val: boolean) {
      this.errors.keyIdCol.isError = val
    },
    setKeyTimeColError(val: boolean) {
      this.errors.keyTimeCol.isError = val
    },
    setProjectNameErrors(val: boolean) {
      this.errors.projectName.isError = val;
    },
    //#endregion

    setProfilingIsEnabled(val: boolean) {
      this.viewData.profilingIsEnabled = val;
      this.errors.profilingIsEnabled.isError = false;
      this.errors.profilingIsEnabled.errorRes = "";
      
      if(!val && !this.viewData.profilingIsCollectinNewProfiles){
        this.errors.profilingIsEnabled.isError = true;
        this.errors.profilingIsEnabled.errorRes = "若不收集現有統計資料，需啟用新的統計資料"
      }else{
        this.errors.profilingIsEnabled.isError = false;
        this.errors.profilingIsEnabled.errorRes = "" 
      }
    },
    setProfilingRefTables(val: string) {
      this.viewData.profilingRefTables = val;
      const errors = getValidator("ReferenceTables").validate(val);
      this.errors.profilingRefTables.isError = errors.length > 0;
      this.errors.profilingRefTables.errorRes = errors.map((e) => e.errorRes).join(',');

    },
    setProfilingTablePrefix(val: string) {
      this.viewData.profilingTablePrefix = val;
      const errors = getValidator("LabelFieldName").validate(val);
      this.errors.profilingTablePrefix.isError = errors.length > 0;
      this.errors.profilingTablePrefix.errorRes = errors.map((e) => e.errorRes).join(',');
    },
    setProfilingIsCollectinNewProfiles(val: boolean) {
      this.viewData.profilingIsCollectinNewProfiles = val;
      this.errors.profilingIsCollectinNewProfiles.isError = false;
      this.errors.profilingIsCollectinNewProfiles.errorRes = "";
      if(!val && !this.viewData.profilingIsEnabled){
        this.errors.profilingIsEnabled.isError = true;
        this.errors.profilingIsEnabled.errorRes = "如果不收集現有統計資料，您應該啟用新的統計資料"
      }else{
        this.errors.profilingIsEnabled.isError = false;
        this.errors.profilingIsEnabled.errorRes = "" 
      }
    },
    setProfilingOutputTableSuffix(val: string) {
      this.viewData.profilingOutputTableSuffix = val;
      const errors = getValidator("LabelFieldName").validate(val);
      this.errors.profilingOutputTableSuffix.isError = errors.length > 0;
      this.errors.profilingOutputTableSuffix.errorRes = errors.map((e) => e.errorRes).join(',');
    },
    setProfilingOutputDbName(val: string) {
      this.viewData.profilingOutputDbName = val;
      const errors = getValidator("DatabaseName").validate(val).concat(
        getValidator("RequiredField").validate(val)
      );
      this.errors.profilingOutputDbName.isError = errors.length > 0;
      this.errors.profilingOutputDbName.errorRes = errors.map((e) => e.errorRes).join(',');

    },


    //#endregion setters

    /**
     * 根據要去的元件名稱，切換主畫面的顯示
     * @param displayName the name of view module defined in router
     * @return true = 可切; false = 不能切
     * 
     */
    changeMainViewBy(displayName: string): boolean {
      let target = this.tabList.findIndex(o => o.displayName == displayName);
      if (target < 0) {
        console.log("system can not find the view");
        return false;
      }

      this.curTabIdx = target;

      this.router.push({
        path: `/main/${this.tabList[target].path}`
      });

      return true;
    },

    /**
     * 如果條件允許;
     * 要整個 main view 往前一個 view
     */
    changeViewForward(): void {
      if (this.canForward) {
        this.changeMainViewBy(this.tabList[this.curTabIdx + 1].displayName);
      }
    },

    /**
     * 如果條件允許; 要整個 main view 往後一個 view
     * 
     */
    changeViewBackword(): void {
      if (this.canBackward) {
        this.changeMainViewBy(this.tabList[this.curTabIdx - 1].displayName);
      }

    },

    getViewErrorsByName(viewName: ViewNames): Array<ErrorDetail> {
      let _errors: Array<ErrorDetail> = [];

      switch (viewName) {
        case "project":
          _errors = [this.errors.projectName];
          break;

        case "sparkConfig":
          _errors = [
            this.errors.sparkCpuCoreExecutor,
            this.errors.sparkCpuCoreNum,
            this.errors.sparkRamDriver,
            this.errors.sparkMasterUrl,
            this.errors.sparkExecutors,
            this.errors.sparkRamExecutor
          ];
          break;

        case "dataLabel":
          _errors = [
            this.errors.labelColName,
            this.errors.labelFieldName,
            this.errors.labelPositiveRate,
            this.errors.labelRate,
            this.errors.labelTableName,
            this.errors.labelTimeColName,
            this.errors.labelTargetColName,
            this.errors.keyIdCol,
            this.errors.keyTableName,
            this.errors.keyTimeCol,
          ]
          break;

        case "dataFeatures":
          _errors = [
            this.errors.profilingIsEnabled,
            this.errors.profilingOutputDbName,
            this.errors.profilingTablePrefix,
            this.errors.profilingOutputTableSuffix,
            this.errors.profilingIsCollectinNewProfiles,
            this.errors.profilingRefTables,

            this.errors.featureBooleanType,
            this.errors.featureCategoricalType,
            this.errors.featureDatabase,
            this.errors.featureDateType,
            this.errors.featureCategoricalDistinctRate,
            this.errors.featureExcluded,
            this.errors.featureIncluded,
            this.errors.featureMaxNum,
            this.errors.featureCategoricalDistinctCount,
            this.errors.featureNumericalType,

          ]
          break;

        case "export":
          // nothing here.
          break;

      }
      return _errors;
    },

    async generateCode() {
      try {
        // collect all data
        const params = {
          project: this.projectName,
          label_table_full_table_name: this.viewData.labelTableName,
          label_table_target_id_column_names: this.viewData.labelTargetColumnName,
          label_table_time_column_name: this.viewData.labelTimeColName,
          label_table_label_column_name: this.viewData.labelFieldName,
          label_table_sampling_rate: this.viewData.labelRate,
          label_table_positive_sampling_rate: this.viewData.labelPositiveRate,
          feature_table_use_databases: this.viewData.featureDatabase,
          feature_table_include_tables: this.viewData.featureIncluded,
          feature_table_exclude_tables: this.viewData.featureExcluded,
          feature_table_max_num_dataframes_per_selection: this.viewData.featureMaxNum,
          feature_table_column_filter_date_type_null_rate: this.viewData.featureDateType,
          feature_table_column_filter_time_type_null_rate: this.viewData.featureTimeType,
          feature_table_column_filter_numerical_type_null_rate: this.viewData.featureNumericalType,
          feature_table_column_filter_boolean_type_null_rate: this.viewData.featureBooleanType,
          feature_table_column_filter_categorical_type_null_rate: this.viewData.featureCateogrical,
          feature_table_column_filter_categorical_type_distinct_count: this.viewData.featureNumDistinctCount,
          feature_table_column_filter_categorical_type_distinct_rate: this.viewData.featureDistinctRate,
          algorithm_min_su: this.viewData.algorithmMinSu,
          key_table_full_table_name: this.viewData.keyTableName,
          // No long need the keyTable's id column and time column. 
          // Ref: https://gitlab.com/cathay-lab-ui-team/product-gui/-/issues/187
          // key_table_target_id_column_names: this.viewData.keyIdCol,
          // key_table_time_column_name: this.viewData.keyTimeCol,
          spark_env_resource_dynamical_allocation: this.viewData.sparkDynamicalAllocation,
          spark_env_num_cpu_core_for_driver: this.viewData.sparkCpuCoreNum,
          spark_env_num_ram_for_driver: this.viewData.sparkRamDriver,
          spark_env_num_cpu_core_for_executor: this.viewData.sparkCpuCoreExecutor,
          spark_env_num_ram_for_executor: this.viewData.sparkRamExecutor,
          spark_env_num_executors: this.viewData.sparkExecutors,
          spark_env_master_url: this.viewData.sparkMasterUrl,
          profiling_use_profile_table: this.viewData.profilingIsEnabled,
          profiling_reference_profile_tables: this.viewData.profilingRefTables,
          profiling_table_prefix: this.viewData.profilingTablePrefix,
          profiling_collect_new_profiles: this.viewData.profilingIsCollectinNewProfiles,
          profiling_output_profile_db: this.viewData.profilingOutputDbName,
          profiling_output_profile_table_suffix: this.viewData.profilingOutputTableSuffix,
          model_output_path: this.viewData.modelOutputPath

        }

        // api params
        const payload = {
          product: {
            name: "tumblebug",
            version: "1"
          },
          action: "code generation",
          params: params
        }

        const res = await axios.post("v1/tumblebug/code_snippet", payload)

        if (res.data.result === "ok") {
          this.sourceCode = res.data.code
          this.sourceCodeId = res.data.snippet_id
          this.isGenerateCodeSuccess = true
        } else throw new Error(res.data.reason)
      } catch (e) {
        this.generateCodeFailRes.title = "設定錯誤"
        this.generateCodeFailRes.content = "我們檢查到有些欄位似乎不合理，請檢查看看"
        this.isGenerateCodeSuccess = false
        console.log("error", e)
      }
    },

    async getDownloadFile(id: string) {
      try {
        const res = await axios.get(`v1/tumblebug/code_snippet/download/${id}`, {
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

    /**
     * 上傳先前已經產生過的 python 檔案. API 回傳檔案中的各種參數設定
     *  
     * @doc https://gitlab.com/cathay-lab-ui-team/product-gui/-/wikis/API-%E6%96%87%E4%BB%B6#dart-%E4%B8%8A%E5%82%B3-python-source-file-%E5%88%B0%E5%89%8D%E7%AB%AF%E7%B3%BB%E7%B5%B1%E6%8A%8A%E8%A8%AD%E5%AE%9A%E5%80%BC%E5%A1%AB%E5%88%B0-ui-%E4%B9%8B%E4%B8%AD%E4%BD%BF%E7%94%A8%E8%80%85%E5%BE%8C%E7%BA%8C%E5%8F%AF%E7%B7%A8%E8%BC%AF
     * @param files 
     * 
     */
    async uploadUserFile(file: any): Promise<boolean> {
      try {
        const fd = new FormData()
        fd.append("file", file as Blob)
        const res = await axios.post(`v1/tumblebug/code_snippet/upload`, fd, {
          headers: { 'Content-Type': 'multipart/form-data' },
          timeout: 120 * 1000
        });

        if (res.data.result == 'ok') {
          console.log('OK. upload completed');
          const params = res.data.params;
          this.setAllViewData(params);
          return true;

        } else {
          console.log("upload failed...", res.data.reason);
          return false;
        }

      } catch (e) {
        console.log("error", e)
        // rethrows, let the UI handle.
        throw e;
      }

    },

    /**
     * sets the display data from remote data
     * @param kv 
     */
    setAllViewData(kv: { [k: string]: any }): void {

      this.setProjectName(kv["spark_env_app_name"]);

      this.setSparkCpuCoreExecutor(kv["spark_env_num_cpu_core_for_executor"]);
      this.setSparkCpuCoreNum(kv["spark_env_num_cpu_core_for_driver"]);
      this.setSparkDynamicalAllocation(kv["spark_env_resource_dynamical_allocation"]);
      this.setSparkExecutors(kv["spark_env_num_executors"]);
      this.setSparkMasterUrl(kv["spark_env_master_url"]);
      this.setSparkRamDriver(kv["spark_env_num_ram_for_driver"]);
      this.setSparkRamExecutor(kv["spark_env_num_ram_for_executor"]);

      this.setLabelTableName(kv["label_table_full_table_name"]);
      this.setLabelTargetColumnName(kv["label_table_target_id_column_names"]);
      this.setLabelTimeColName(kv["label_table_time_column_name"]);
      this.setLabelFieldName(kv["label_table_label_column_name"]);
      this.setLabelPositiveRate(kv["label_table_positive_sampling_rate"]);
      this.setLabelRate(kv["label_table_sampling_rate"]);

      this.setKeyTableName(kv["key_table_full_table_name"]);

      this.setProfilingOutputDbName(kv["profiling_output_profile_db"]);
      this.setProfilingOutputTableSuffix(kv["profiling_output_profile_table_suffix"]);
      this.setProfilingTablePrefix(kv["profiling_table_prefix"]);
      this.setProfilingRefTables(kv["profiling_reference_profile_tables"]);
      this.setProfilingIsCollectinNewProfiles(kv["profiling_collect_new_profiles"]);
      this.setProfilingIsEnabled(kv["profiling_use_profile_table"]);

      this.setFeatureBooleanType(kv["feature_table_column_filter_boolean_type_null_rate"]);
      this.setFeatureCateogricalType(kv["feature_table_column_filter_categorical_type_null_rate"]);
      this.setFeatureDatabase(kv["feature_table_use_databases"]);
      this.setFeatureDateType(kv["feature_table_column_filter_date_type_null_rate"]);
      this.setFeatureDistinctRate(kv["feature_table_column_filter_categorical_type_distinct_rate"]);
      this.setFeatureExcluded(kv["feature_table_exclude_tables"]);
      this.setFeatureIncluded(kv["feature_table_include_tables"]);
      this.setFeatureMaxNum(kv["feature_table_max_num_dataframes_per_selection"]);
      this.setFeatureNumDistinctCount(kv["feature_table_column_filter_categorical_type_distinct_count"]);
      this.setFeatureNumericalType(kv["feature_table_column_filter_numerical_type_null_rate"]);
      this.setFeatureTimeType(kv["feature_table_column_filter_time_type_null_rate"]);
      this.setAlgorithmMinSu(kv["algorithm_min_su"]);
      this.setModelOutputPath(kv["model_output_path"]);

    },

    /**
     * validates all current view data by its validators.
     */
    validateAllViewData(): void {

      this.setFeatureBooleanType(this.viewData.featureBooleanType);
      this.setFeatureCateogricalType(this.viewData.featureCateogrical);
      this.setFeatureDatabase(this.viewData.featureDatabase);
      this.setFeatureDateType(this.viewData.featureDateType);
      this.setFeatureDistinctRate(this.viewData.featureDistinctRate);
      this.setFeatureExcluded(this.viewData.featureExcluded);
      this.setFeatureIncluded(this.viewData.featureIncluded);
      this.setFeatureMaxNum(this.viewData.featureMaxNum);
      this.setFeatureNumDistinctCount(this.viewData.featureNumDistinctCount);
      this.setFeatureNumericalType(this.viewData.featureNumericalType);
      this.setFeatureTimeType(this.viewData.featureTimeType);
      this.setAlgorithmMinSu(this.viewData.algorithmMinSu);

      this.setKeyIdCol(this.viewData.keyIdCol);
      this.setKeyTableName(this.viewData.keyTableName);
      this.setKeyTimeCol(this.viewData.keyTimeCol);

      this.setLabelFieldName(this.viewData.labelFieldName);
      this.setLabelPositiveRate(this.viewData.labelPositiveRate);
      this.setLabelRate(this.viewData.labelRate);
      this.setLabelTableName(this.viewData.labelTableName);
      this.setLabelTargetColumnName(this.viewData.labelTargetColumnName);
      this.setLabelTimeColName(this.viewData.labelTimeColName);

      this.setProfilingIsEnabled(this.viewData.profilingIsEnabled);
      this.setProfilingIsCollectinNewProfiles(this.viewData.profilingIsCollectinNewProfiles);
      this.setProfilingOutputDbName(this.viewData.profilingOutputDbName);
      this.setProfilingOutputTableSuffix(this.viewData.profilingOutputTableSuffix);
      this.setProfilingRefTables(this.viewData.profilingRefTables);
      this.setProfilingTablePrefix(this.viewData.profilingTablePrefix);

      this.setProjectName(this.projectName);

      this.setSparkCpuCoreExecutor(this.viewData.sparkCpuCoreExecutor);
      this.setSparkCpuCoreNum(this.viewData.sparkCpuCoreNum);
      this.setSparkMasterUrl(this.viewData.sparkMasterUrl);
      this.setSparkDynamicalAllocation(this.viewData.sparkDynamicalAllocation);
      this.setSparkExecutors(this.viewData.sparkExecutors);
      this.setSparkRamDriver(this.viewData.sparkRamDriver);
      this.setSparkRamExecutor(this.viewData.sparkRamExecutor);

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
    displayNotification(show:boolean, type: "normal" | "alert" = "normal",
      message:string = "", isAutoClose:boolean = false, timeoutInMilliseconds:number = 10000 ):void{
      if(this.isNotificationVisible == show){
        return;
      }

      if(!show && !isNaN(_notificationCloseTimeoutId)){
        window.clearTimeout(_notificationCloseTimeoutId)
      }

      if(!isAutoClose && !isNaN(_notificationCloseTimeoutId)){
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
     * 重設 Ui Tab 狀態與正在使用的 view. 
     */
    resetAndNavigateToHome():void {
      while(this.canBackward){
        this.changeViewBackword();
      }
      this.curUserStep = 1
    }

  },
  getters: {
    getErrorTableIndices(state) {
      return [...new Set(state.errorTableIndices)]
    },

    currentViewName(state): ViewNames {
      return state.tabList[state.curTabIdx].name as ViewNames;
    },

    currentViewDisplayName(state): string {
      return state.tabList[state.curTabIdx].displayName;
    },


    /**
     * 是否可以往後一個 view
     */
    canBackward(state): boolean {
      return state.isBackwardEnabled && state.curTabIdx > 0;
    },

    /**
     * 是否可以往前一個 view
     * @param state main view state object
     */
    canForward(state): boolean {
      return state.isForwardEnabled && state.curTabIdx < state.tabList.length - 1;
    },
    listerItems(): Array<TableItem> {
      return this.lister.listManager.items as Array<TableItem>
    },
    listerfilterItems(): Array<TableItem> {
      return this.lister.listManager.filterItems as Array<TableItem>
    }
  }
})
