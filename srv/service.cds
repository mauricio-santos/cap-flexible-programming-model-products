using {santos as entities} from '../db/schema';

service Product_SRV {
    entity ProductSet as projection on entities.Products;
    entity VH_CurrencySet as projection on entities.VH_Currencies;
};