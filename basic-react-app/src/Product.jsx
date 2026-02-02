import "./Product.css";
import Price  from "./Price";

function Product({ title , idx }) {

 let oldPrices = ["12,495" , "11,900" , "1,599" , "599"];
  let newPrices = ["8999" , "9,199" , "899" , "278"];
  let description = ["8,000 DPI" , "intutive surface" , "designed for ipad pro" , "wireless"]
return (
      <div className="Product">
        <h4>{title}</h4>
        <p>Title</p>
        <p>{description[idx]}</p>
        <Price oldPrice ={oldPrices[idx]} newPrice ={newPrices[idx]}/>
       

      </div>
    );
}
export default Product;