import { addAffiliate, updateAffiliate } from "@/services/AffiliateService";
import { affiliateSchema } from "@/validations/affiliateSchema";
import { useToast } from "@chakra-ui/react";
import { useFormik } from "formik";
import { useState } from "react";
import { useQueryClient } from "react-query";

export function useAffiliateAddForm(onClose) {
    
    const [isLoading, setIsLoading] = useState(false);
    const toast = useToast();
    // Get QueryClient from the context
    const queryClient = useQueryClient()

    // formik form handling
    const formik = useFormik({
        initialValues: {
            name: '',
            link: '',
            countries: [],
        },
        validationSchema: affiliateSchema,
        onSubmit: (value) => {
            setIsLoading(true);
            // adding affiliate infos
            addAffiliate(value.name, value.link, value.countries)
            .then(res => {
                toast({
                    title: 'Success!',
                    description: "Your affiliate infos has been updated successfully!",
                    status: 'success',
                    position: 'top',
                    duration: 4000,
                    isClosable: true,
                });
                setIsLoading(false);
                formik.resetForm();
                onClose();
                queryClient.invalidateQueries('affiliate-brokers');
            })
            .catch(err => {
                setIsLoading(true);
                // error on insertion
                toast({
                    title: 'Error!',
                    description: "Error occured when updating affiliate infos! Please retry after a while!",
                    status: 'error',
                    position: 'top',
                    duration: 4000,
                    isClosable: true,
                });
                setIsLoading(false);
            });
        }
    });

    return { formik, isLoading, setIsLoading } 
}

export function useAffiliateEditForm(onClose, editObject) {
    
    const [isLoading, setIsLoading] = useState(false);
    const toast = useToast();

    // Get QueryClient from the context
    const queryClient = useQueryClient()

    // formik form handling
    const formik = useFormik({
        initialValues: {
            name: editObject.name,
            link: editObject.affiliate_link,
            countries: editObject.countries
        },
        validationSchema: affiliateSchema,
        onSubmit: (value) => {
            setIsLoading(true);
            // adding affiliate infos
            updateAffiliate(editObject._id, value.name, value.link, value.countries)
            .then(res => {
                toast({
                    title: 'Success!',
                    description: "Your affiliate infos has been updated successfully!",
                    status: 'success',
                    position: 'top',
                    duration: 4000,
                    isClosable: true,
                });
                setIsLoading(false);
                formik.resetForm();
                onClose();
                queryClient.invalidateQueries('affiliate-brokers');
            })
            .catch(err => {
                setIsLoading(true);
                // error on insertion
                toast({
                    title: 'Error!',
                    description: "Error occured when updating affiliate infos! Please retry after a while!",
                    status: 'error',
                    position: 'top',
                    duration: 4000,
                    isClosable: true,
                });
                setIsLoading(false);
            });
        }
    });

    return { formik, isLoading, setIsLoading } 
}