import { defineStore } from 'pinia'
import axios from '../api/axiosConfig'
import getValidator from '../../../../common/frontend/src/validator'
import { type ErrorDetail } from '../../../../common/frontend/src/validator'

type Mole = {
  startView: StartView
}

type StartView = {
  projectName: string,
  errors: {
    projectName: ErrorDetail
  }
}

export const useMoleStore = defineStore('mole', {
  state: (): Mole => ({
    startView: {
      projectName: "",
      errors: {
        projectName: {
          isError: false,
          errorRes: ""
        }
      }
    }
  }),
  actions: {
    setProjectName(name: string) {
      this.startView.projectName = name;
      const errors = getValidator("ProjectName").validate(this.startView.projectName);
      this.startView.errors.projectName.isError = errors.length > 0;
      this.startView.errors.projectName.errorRes = errors.map((v, i, _) => v.errorRes).join(",");
    },
    async uploadUserFile(files: any): Promise<boolean> {
      return false
      // try {
      //   console.log(`try to upload ${files}`)
      //   const res = await axios.post(``, files, {
      //     headers: { 'Content-Type': 'multipart/form-data' },
      //     timeout: 120 * 1000
      //   })

      //   if (res.data.result === 'ok') {
      //     console.log("OK, upload completed")
      //     const params = res.data.params
      //     this.setAllViewData(params)
      //     return true
      //   } else {
      //     console.log("upload failed...", res.data.reason)
      //   }
      // } catch (e) {
      //   console.log("error", e)
      //   // rethrows, let the UI handle.
      //   throw e;
      // }
    },
    setAllViewData(): void {}
  }
})