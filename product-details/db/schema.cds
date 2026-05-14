namespace product.management;

entity Products {

    key ItemId : Integer;
    description   : String(100);
    quantity     : Integer;
    price : Decimal;

}
