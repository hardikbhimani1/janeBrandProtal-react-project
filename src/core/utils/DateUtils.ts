import dayjs, { Dayjs } from "dayjs"

export default class DateUtils {

  public static readonly MMDDYYYY = "MM/DD/YYYY";
  public static readonly MMDDYYYYANDTIME = "MM/DD/YYYY hh:mm a";

  public static toDisplayMMDDYYYYWithSlash(date: Date): string {
    return dayjs(date.toString()).format(DateUtils.MMDDYYYY)
  }

  public static toDisplayMMDDYYYYWithSlashAndTime(date: Date): string {
    return dayjs(date.toString()).format(DateUtils.MMDDYYYYANDTIME)
  }

  public static toAnotherFormat(currentDateStr: string, currentFormatString: string, newFormatString:string) {
    const cDate = dayjs(currentDateStr).format(newFormatString)
    return cDate
  }

  public static getStartOfTheDay() {
    let startOfTheDay = dayjs().startOf('date').format('YYYY-MM-DDTHH:mm:ss.SSS')
    startOfTheDay = `${startOfTheDay}Z` // 2016-11-09T00:00:00.000Z
    return startOfTheDay
  }

  public static getEndOfTheDay() {
    let endOfTheDay = dayjs().endOf('date').format('YYYY-MM-DDTHH:mm:ss.SSS')
    endOfTheDay = `${endOfTheDay}Z` // 2016-11-09T00:00:00.000Z
    return endOfTheDay
  }

  public static getCurrentDateString() {
    return dayjs().format('MM-DD-YYYY')
  }
  
}
