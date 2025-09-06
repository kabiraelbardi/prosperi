import { object, string, array } from "yup";

export const affiliateSchema = object({
    name: string().required("Affiliate Name is required!"),
    link: string().matches(
        /((https?):\/\/)?(www.)?[a-z0-9]+(\.[a-z]{2,}){1,3}(#?\/?[a-zA-Z0-9#]+)*\/?(\?[a-zA-Z0-9-_]+=[a-zA-Z0-9-%]+&?)?$/,
        'Enter correct url!').required('Please enter affiliate link!'),
    countries: array().min(1, "At least 1 country should be selected").required('Country is required !')
});