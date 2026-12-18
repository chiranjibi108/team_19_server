export const  pagination =({
      totalCounts,
      page_limit,
      current_page,
}:{
    totalCounts:number;
    page_limit:number;
    current_page:number;
})=>{
        const total_pages = Math.ceil(totalCounts / page_limit);
        const next_page = current_page < total_pages ? current_page + 1 : null;
        const prev_page = current_page > 1 ? current_page - 1 : null;

       return {
          total:totalCounts,
          total_pages,
          next_page,
          current_page,
          prev_page
       };

};