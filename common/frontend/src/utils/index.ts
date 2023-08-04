
class DateUtil{

    /**
     * Gets a ISO time string, but with format `YYYY-MM-DDTmm_hh_ss`
     * to be consistent with the format of the file name in the backend.
     * 
     * e.g. 2023-08-04T07_54_43
     */
    public static getISOTimeForNow(): string{
        let date = new Date().toISOString();
        return date.slice(0, date.lastIndexOf(".") ).replace(/:/g, "_");
    }

}

export default DateUtil;