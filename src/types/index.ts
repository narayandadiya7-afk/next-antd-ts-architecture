import dayjs from "dayjs";

export type TUser = {
  id: string;
  emailId: string;
  name: string;
  password?: string;
  avatar?: string;
  createdAt: string;
  updatedAt: string;
}

export type TPage = {
  id: string;
  title: string;
  slug: string;
  content: string;
  createdOn: string;
  updatedOn: string;
}

export type TFilterModel = {
  id?: number;
  totalRows?: number;
  pageSize: number;
  currentPage: number;
  searchText?: string;
  filterRowsCount?: number;
  orderType?: string;
  orderBy?: string;
  fromDate?: Date | string | null | dayjs.Dayjs;
  toDate?: Date | string | null | dayjs.Dayjs;
  
};

export type TDataResponse = {
  returnCode: number;
  responseDateTime: string;
  description: string;
};


export type TResponseModel = {
  filterModel?: TFilterModel;
  dataResponse: TDataResponse;
  data: any;
};