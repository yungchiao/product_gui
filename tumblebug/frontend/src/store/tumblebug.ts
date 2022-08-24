import { defineStore } from 'pinia'
import axios from '../api/axiosConfig'
import {ViewNames, viewStacks} from '../router'
import { useRouter, Router } from 'vue-router'
import getValidator from '../../../../common/frontend/src/validator'
import { type ErrorDetail } from '../../../../common/frontend/src/validator';
import { StatusOnlineIcon } from '@heroicons/vue/solid'
import { ErrorCodes } from 'vue'

type ViewData = {
  // spark
  sparkDynamicalAllocation: boolean,
  sparkCpuCoreNum: number,
  sparkRamDriver: string,
  sparkExecutors: number,
  sparkCpuCoreExecutor: number,
  sparkRamExecutor: string,
  // labelTable
  labelTableName: string,
  labelColName: string,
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
  featureDistinct: number,
  // keyTable
  keyTableName: string,
  keyIdCol: string
  keyTimeCol: string
}


type Errors = {
  sparkRamDriver: ErrorDetail,
  sparkRamExecutor: ErrorDetail,
  sparkCpuCoreNum: ErrorDetail,
  sparkExecutors: ErrorDetail,
  sparkCpuCoreExecutor: ErrorDetail,
  labelTableName: ErrorDetail,
  labelColName: ErrorDetail,
  labelTimeColName: ErrorDetail,
  labelFieldName: ErrorDetail,
  labelRate: ErrorDetail,
  labelPositiveRate: ErrorDetail,
  featureDatabase: ErrorDetail,
  featureIncluded: ErrorDetail,
  featureExcluded: ErrorDetail,
  featureMaxNum: ErrorDetail,
  featureDateType: ErrorDetail,
  featureTimeType: ErrorDetail,
  featureNumericalType: ErrorDetail,
  featureBooleanType: ErrorDetail,
  featureCategoricalType: ErrorDetail,
  featureNumDistinctType: ErrorDetail,
  featureDistinctType: ErrorDetail,
  keyTableName: ErrorDetail,
  keyIdCol: ErrorDetail,
  keyTimeCol: ErrorDetail,
  projectName: ErrorDetail
}


type Tumblebug = {
  projectName: string
  curTabIdx: number,
  curUserStep: number,
  isNextStep: boolean,
  sourceCode: string,
  sourceCodeId: string,
  sourceFile: null,
  errorTableIndices: Array<number>,
  tabList: Array<{displayName:string, path:string, name:string }>,
  router: Router,
  viewData: ViewData,
  errors: Errors,
  isBackwardEnabled: boolean,
  isForwardEnabled: boolean
}

export const useTumblebugStore = defineStore('tumblebug', {
  state: (): Tumblebug => ({
    projectName: "",
    curTabIdx: 0,
    curUserStep: 1,
    isNextStep: false,
    sourceCode: "",
    sourceCodeId: "",
    sourceFile: null,
    tabList: [...viewStacks],
    router: useRouter(),
    errorTableIndices: [],
    viewData: {
      // spark
      sparkDynamicalAllocation: true,
      sparkCpuCoreNum: 2,
      sparkRamDriver: "16GB",
      sparkExecutors: 2,
      sparkCpuCoreExecutor: 1,
      sparkRamExecutor: "2GB",
      // labelTable
      labelTableName: "",
      labelColName: "",
      labelTimeColName: "",
      labelFieldName: "label",
      labelRate: 0.8,
      labelPositiveRate: 0.5,
      // featureTable
      featureDatabase: "",
      featureIncluded: "",
      featureExcluded: "",
      featureMaxNum: 20,
      featureDateType: 0.95,
      featureTimeType: 0.95,
      featureNumericalType: 0.95,
      featureBooleanType: 0.95,
      featureCateogrical: 0.95,
      featureNumDistinctCount: 100,
      featureDistinct: 0.97,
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
      featureNumDistinctType: {
        isError: false,
        errorRes: ""
      },
      featureDistinctType: {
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
      }
    },

    isBackwardEnabled: true,
    isForwardEnabled: true
  }),

  actions: {
    /**
     * project name 變動. 要檢驗
     */
    setProjectName(name: string) {
      
      this.projectName = name;
      this.errors.projectName.isError = this.validateViewDataByName("project").length > 0;
      this.errors.projectName.errorRes = this.validateViewDataByName("project").map( (v, i, _) => v.errorRes ).join(",");
      console.debug(`project name changed. error? ${this.errors.projectName.isError}`)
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
    },
    setSparkExecutors(val: number) {
      this.viewData.sparkExecutors = val;
    },
    setSparkCpuCoreExecutor(val: number) {
      this.viewData.sparkCpuCoreExecutor = val;
    },
    setSparkRamDriver(val: string) {
      this.viewData.sparkRamDriver = val;
    },
    setSparkRamExecutor(val: string) {
      this.viewData.sparkRamExecutor = val;
    },
    setLabelTableName(val: string) {
      this.viewData.labelTableName = val
    },
    setLabelColName(val: string) {
      this.viewData.labelColName = val
    },
    setLabelTimeColName(val: string) {
      this.viewData.labelTimeColName = val
    },
    setLabelFieldName(val: string) {
      this.viewData.labelFieldName = val
    },
    setLabelRate(val: number) {
      this.viewData.labelRate = val
    },
    setLabelPositiveRate(val: number) {
      this.viewData.labelPositiveRate = val
    },
    setFeatureDatabase(val: string) {
      this.viewData.featureDatabase = val
    },
    setFeatureIncluded(val: string) {
      this.viewData.featureIncluded = val
    },
    setFeatureExcluded(val: string) {
      this.viewData.featureExcluded = val
    },
    setFeatureMaxNum(val: number) {
      this.viewData.featureMaxNum = val
    },
    setFeatureDateType(val: number) {
      this.viewData.featureDateType = val
    },
    setFeatureTimeType(val: number) {
      this.viewData.featureTimeType = val
    },
    setFeatureNumericalType(val: number) {
      this.viewData.featureNumericalType = val
    },
    setFeatureBooleanType(val: number) {
      this.viewData.featureBooleanType = val
    },
    setFeatureCateogricalType(val: number) {
      this.viewData.featureCateogrical = val
    },
    setFeatureNumDistinctCount(val: number) {
      this.viewData.featureNumDistinctCount = val
    },
    setFeatureDistinctType(val: number) {
      this.viewData.featureDistinct = val
    },
    setKeyTableName(val: string) {
      this.viewData.keyTableName = val
    },
    setKeyIdCol(val: string) {
      this.viewData.keyIdCol = val
    },
    setKeyTimeCol(val: string) {
      this.viewData.keyTimeCol = val
    },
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
      this.errors.featureNumDistinctType.isError = val
    },
    setFeatureDistinctTypeError(val: boolean) {
      this.errors.featureDistinctType.isError = val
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
    setProjectNameErrors(val: boolean){
      this.errors.projectName.isError = val;
    },

    /**
     * 根據要去的元件名稱，切換主畫面的顯示
     * @param displayName the name of view module defined in router
     * 
     */
    changeMainViewBy(displayName:string) {
      let target = this.tabList.findIndex( o => o.displayName == displayName );
      if (target < 0 ){
        console.log("system can not find the view");
        return;
      }

      this.curTabIdx = target;

      this.router.push({
        path: `/main/${this.tabList[target].path}`
      });

    },

    /**
     * 如果條件允許;
     * 要整個 main view 往前一個 view
     */
    changeViewForward():void{
      if(this.canForward){
        this.changeMainViewBy(this.tabList[this.curTabIdx+1].displayName);
      }
    },

    /**
     * 如果條件允許; 要整個 main view 往後一個 view
     * 
     */
    changeViewBackword():void{
      if(this.canBackward){
        this.changeMainViewBy(this.tabList[this.curTabIdx-1].displayName);
      }

    },

    getViewErrorsByName(viewName:ViewNames): Array<ErrorDetail>{
      let _errors: Array<ErrorDetail> = [];

      switch(viewName){
        case "project":
          _errors = [ this.errors.projectName ]; 
          break;

        case "sparkConfig":
          _errors = [
            this.errors.sparkCpuCoreExecutor,
            this.errors.sparkCpuCoreNum,
            this.errors.sparkRamDriver,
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
            this.errors.keyIdCol,
            this.errors.keyTableName,
            this.errors.keyTimeCol,
          ]
          break;

        case "dataFeatures":
          _errors = [
            this.errors.featureBooleanType,
            this.errors.featureCategoricalType,
            this.errors.featureDatabase,
            this.errors.featureDateType,
            this.errors.featureDistinctType,
            this.errors.featureExcluded,
            this.errors.featureIncluded,
            this.errors.featureMaxNum,
            this.errors.featureNumDistinctType,
            this.errors.featureNumericalType,

          ]
          break;

        case "export":
          // nothing here.
          break;

      }
      return _errors;
    },

    /**
     * 針對特定 view 驗證上面的 user 輸入資料; 回傳輸入錯誤的結果; 
     * 並更新 state.errors 的集合, 個 view 應該呼叫這個方法就可以了
     * 如果回傳 [] 或 null 代表 OK
     */
    validateViewDataByName(viewName:ViewNames):Array<ErrorDetail>{

      let _errors: Array<ErrorDetail> = [];
      switch(viewName){
        case "project":

          _errors = [ ...getValidator("ProjectName").validate(this.projectName) ]; 
          break;


        case "sparkConfig":
          _errors = [
            ...getValidator("SparkRamExecutor").validate(this.viewData.sparkRamExecutor),
            ...getValidator("SparkRamDriver").validate(this.viewData.sparkRamDriver),
          ];
          break;

        case "dataLabel":
          // TODO
          _errors: [
            

          ]
          break;

        case "dataFeatures":
          // TODO
          _errors: [

          ]
          break;

        case "export":
          return [];

      }

      
      return _errors;
    },

    async generateCode() {
      try {
        // collect all data
        const params = {
          project: this.projectName,
          label_table_full_table_name: this.viewData.labelTableName,
          label_table_target_id_column_names: this.viewData.labelColName,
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
          feature_table_column_filter_categorical_type_distinct_rate: this.viewData.featureDistinct,
          key_table_full_table_name: this.viewData.keyTableName,
          key_table_target_id_column_names: this.viewData.keyIdCol,
          key_table_time_column_name: this.viewData.keyTimeCol,
          spark_env_resource_dynamical_allocation: this.viewData.sparkDynamicalAllocation,
          spark_env_num_cpu_core_for_driver: this.viewData.sparkCpuCoreNum,
          spark_env_num_ram_for_driver: this.viewData.sparkRamDriver,
          spark_env_num_cpu_core_for_executor: this.viewData.sparkCpuCoreExecutor,
          spark_env_num_ram_for_executor: this.viewData.sparkRamExecutor,
          spark_env_num_executors: this.viewData.sparkExecutors,
          // TODO: 填上 user 填的值
          profiling_use_profile_table: true, 
          profiling_reference_profile_tables: "",
          profiling_table_prefix: "tb_profiling",
          profiling_collect_new_profiles: true,
          profiling_output_profile_db: "default",
          profiling_output_profile_table_suffix: "my_profiling_test",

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

        const res = await axios.post("v1/tumblebug/code_snippet", payload )

        if (res.data.result === "ok") {
          this.sourceCode = res.data.code
          this.sourceCodeId = res.data.snippet_id
        } else throw new Error(res.data.reason)
      } catch(e) {
        console.log("error", e)
      }
    },
    async getDownloadFile(id: string) {
      try {
        const res = await axios.get(`v1/tumblebug/code_snippet/download/${id}`, {
          responseType: "blob"
        })

        if (res.data.result !== 'failed') {
          this.sourceFile = res.data.FileStream
        } else throw new Error(res.data.reason)
      } catch(e) {
        console.log("error", e)
      }
    }

  },
  getters: {
    getErrorTableIndices(state) {
      return [...new Set(state.errorTableIndices)]
    },

    currentViewName(state):ViewNames{
      return state.tabList[state.curTabIdx].name as ViewNames;
    },

    currentViewDisplayName(state):string{
      return state.tabList[state.curTabIdx].displayName;
    },


    /**
     * 是否可以往後一個 view
     */
    canBackward(state):boolean{
      return state.isBackwardEnabled && state.curTabIdx > 0;
    },

    /**
     * 是否可以往前一個 view
     * @param state main view state object
     */
    canForward(state):boolean{
      return state.isForwardEnabled && state.curTabIdx < state.tabList.length - 1;
    }
  }
})