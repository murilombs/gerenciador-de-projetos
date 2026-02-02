export interface ICourse {
  id?: number
  name: string
  client: string
  start_date: string
  end_date: string
  thumbnail?: File | string | null
  favorite?: Boolean
}

export interface ICourseList {
  courseList: Array<ICourse>
}
