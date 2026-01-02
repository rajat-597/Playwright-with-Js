
export class CartPage{
    constructor(page){
        this.page = page;
        this.productCount = '#tbodyid > tr td:nth-child(2)';
    }

    async presenceOfProduct(pname){
      const options =   await this.page.$$(this.productCount);
      for(let option of options){
        if(await option.textContent() === pname){
            return true;
        }
        break;
      }
    }

    async itemsCount(){
     await this.page.waitForSelector(this.productCount);
     const options =   await this.page.locator(this.productCount).count();
     return options;
    }
}