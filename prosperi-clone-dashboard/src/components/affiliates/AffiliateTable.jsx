import {
    Modal,
    ModalOverlay,
    ModalContent,
    ModalHeader,
    ModalFooter,
    ModalBody,
    ModalCloseButton,
    Table,
    Thead,
    Tbody,
    Tr,
    Th,
    Td,
    TableContainer,
    IconButton,
    Button,
    useDisclosure,
    FormControl,
    FormLabel,
    Input,
    useToast
} from '@chakra-ui/react';
import Select from 'react-select';
import UsersTableSkelton from '../shared/skeltons/UserTableSkelton';
import { MdOutlineModeEditOutline } from 'react-icons/md';
import { BsFillTrashFill } from 'react-icons/bs';
import countriesOptions from '../../utils/data/countries.json';
import { queryAffiliateBrokers } from '@/hooks/react-query/AffiliateRQ';
import { useEffect, useState } from 'react';
import { deleteAffiliate, updateAffiliate } from '@/services/AffiliateService';
import { useAffiliateAddForm, useAffiliateEditForm } from '@/hooks/forms/AffiliateForm';

function AffiliateAddForm(props) {
    
    const { isOpen, onOpen, onClose } = props.controls;
    // formik custom hook
    const { formik, isLoading, setIsLoading } = useAffiliateAddForm(onClose);

    // on countrie multi select change
    function onCountriesChangeHandler(newVal) {
        // newVal is an array of object {value, label} that contains all selected values
        // we need only values to store on the db
        const countrie_codes = [];
        // looping on selected values array of objects
        for (let i = 0; i < newVal.length; i++) {
            countrie_codes.push(newVal[i].value);
        }
        // set countries formik state
        formik.setFieldValue('countries', countrie_codes);
    }

    return (
        <Modal isOpen={isOpen} onClose={onClose}>
            <ModalOverlay />
            <ModalContent>
            <ModalHeader>Add an affiliate link</ModalHeader>
            <ModalCloseButton />
            <ModalBody>
                <FormControl>
                    <FormLabel>Affiliate Link</FormLabel>
                    <Input 
                        id="link" 
                        name="link" 
                        onChange={formik.handleChange} 
                        value={formik.values.link} 
                        size="md" 
                        isInvalid={formik.errors.link}
                    />      
                </FormControl>
                <br />
                <FormControl>
                    <FormLabel>Affiliate name</FormLabel>
                    <Input 
                        id="name" 
                        name="name" 
                        onChange={formik.handleChange} 
                        value={formik.values.name} 
                        size="md"
                        isInvalid={formik.errors.name}
                    />      
                </FormControl>
                <br />
                <FormControl>
                    <FormLabel>Countries</FormLabel>
                    <Select
                        isMulti
                        id="countries"
                        name="countries"
                        onChange={onCountriesChangeHandler}
                        options={countriesOptions}
                        className="basic-multi-select"
                        classNamePrefix="select"
                    /> 
                </FormControl>
                <br />
                {formik.errors.link && formik.touched.link && (
                    <p style={{ color: "red"}}>
                        * {formik.errors.link}
                    </p>
                )}
                {formik.errors.name && formik.touched.name && (
                    <p style={{ color: "red"}}>
                        * {formik.errors.name}
                    </p>
                )}
                {formik.errors.countries && formik.touched.countries && (
                    <p style={{ color: "red"}}>
                        * {formik.errors.countries}
                    </p>
                )}
            </ModalBody>
            <ModalFooter>
                <Button colorScheme='blue' mr={3} onClick={onClose}>Close</Button>
                <Button variant='solid' colorScheme="green" isLoading={isLoading} onClick={formik.handleSubmit}>Save</Button>
            </ModalFooter>
            </ModalContent>
        </Modal>
    );
}

function AffiliateEditForm(props) {
    
    const { isOpens, onOpens, onCloses } = props.controls;
    const { editObject } = props;
    // formik custom hook
    const { formik, isLoading, setIsLoading } = useAffiliateEditForm(onCloses, editObject);


    // on countrie multi select change
    function onCountriesChangeHandler(newVal) {
        // newVal is an array of object {value, label} that contains all selected values
        // we need only values to store on the db
        const countrie_codes = [];
        // looping on selected values array of objects
        for (let i = 0; i < newVal.length; i++) {
            countrie_codes.push(newVal[i].value);
        }
        // set countries formik state
        formik.setFieldValue('countries', countrie_codes);
    }

    // used to collect preselected countries
    function getDefaultCountries() {
        // prepare preselected options
        const options = [];
        // looping through countries data and selected coutries code
        // and get the countries full object
        for (let i = 0; i < countriesOptions.length; i++) {
            for (let j = 0; j < editObject.countries.length; j++) {
                if(countriesOptions[i].value == editObject.countries[j]) {
                    options.push(countriesOptions[i]);
                }
            }
        }
        return options;
    }


    return (
        <Modal isOpen={isOpens} onClose={onCloses}>
            <ModalOverlay />
            <ModalContent>
            <ModalHeader>Edit an affiliate link</ModalHeader>
            <ModalCloseButton />
            <ModalBody>
                <FormControl>
                    <FormLabel>Affiliate Link</FormLabel>
                    <Input 
                        id="link" 
                        name="link" 
                        onChange={formik.handleChange} 
                        value={formik.values.link} 
                        size="md" 
                        isInvalid={formik.errors.link}
                    />      
                </FormControl>
                <br />
                <FormControl>
                    <FormLabel>Affiliate name</FormLabel>
                    <Input 
                        id="name" 
                        name="name" 
                        onChange={formik.handleChange} 
                        value={formik.values.name} 
                        size="md"
                        isInvalid={formik.errors.name}
                    />      
                </FormControl>
                <br />
                <FormControl>
                    <FormLabel>Countries</FormLabel>
                    <Select
                        isMulti
                        id="countries"
                        name="countries"
                        defaultValue={getDefaultCountries()}
                        onChange={onCountriesChangeHandler}
                        options={countriesOptions}
                        className="basic-multi-select"
                        classNamePrefix="select"
                    /> 
                </FormControl>
                <br />
                {formik.errors.link && formik.touched.link && (
                    <p style={{ color: "red"}}>
                        * {formik.errors.link}
                    </p>
                )}
                {formik.errors.name && formik.touched.name && (
                    <p style={{ color: "red"}}>
                        * {formik.errors.name}
                    </p>
                )}
                {formik.errors.countries && formik.touched.countries && (
                    <p style={{ color: "red"}}>
                        * {formik.errors.countries}
                    </p>
                )}
            </ModalBody>
            <ModalFooter>
                <Button colorScheme='blue' mr={3} onClick={onCloses}>Close</Button>
                <Button variant='solid' colorScheme="green" isLoading={isLoading} onClick={formik.handleSubmit}>Edit</Button>
            </ModalFooter>
            </ModalContent>
        </Modal>
    );
}

function AffiliateTable() {

    const { isLoading, data, isError } = queryAffiliateBrokers();
    const [editObject, setEditObject] = useState(null);
    const { isOpen, onOpen, onClose } = useDisclosure();
    const { isOpen: isOpens, onOpen: onOpens, onClose: onCloses } = useDisclosure();
    const toast = useToast();

    function enableEditFormHandler(affiliateObject) {
        // edit state object
        setEditObject(affiliateObject);
        // open form with Table Line values
        onOpens();
    }

    // delete broker infos by id
    function deleteBrokerHandler(id) {
        if(confirm('Are you sure you want to delete this row ?')) {
            deleteAffiliate(id)
            .then(res => {
                toast({
                    title: 'Success!',
                    description: "Your affiliate infos has been deleted successfully!",
                    status: 'success',
                    position: 'top',
                    duration: 4000,
                    isClosable: true,
                });
            });
        }
    }

    if(isLoading) return <UsersTableSkelton onlyTable />

    return (
        <>
        <Button 
            size="lg" 
            backgroundColor="black" 
            color="white" 
            colorScheme="none" 
            onClick={() => { setEditObject(null); onOpen() }}
        >
            Add affiliate Link
        </Button>
        <TableContainer>
            <Table variant='simple'>
                <Thead>
                    <Tr>
                        <Th>Affiliate Link</Th>
                        <Th>Name</Th>
                        <Th>Countries</Th>
                        <Th></Th>
                    </Tr>
                </Thead>
                <Tbody>
                    {data.map((e, k) => (
                        <Tr key={k}>
                            <Td>{e.affiliate_link}</Td>
                            <Td>{e.name}</Td>
                            <Td>
                                {e.countries.map( (e, k) => ( 
                                    <b key={k}>{e}, </b>
                                ))}
                            </Td>
                            <Td>
                                <IconButton
                                    size="sm"
                                    colorScheme="none"
                                    backgroundColor="black"
                                    aria-label='Edit link'
                                    icon={<MdOutlineModeEditOutline />}
                                    marginRight="5px"
                                    onClick={() => enableEditFormHandler(e)}
                                />
                                <IconButton
                                    size="sm"
                                    colorScheme="none"
                                    backgroundColor="red"
                                    aria-label='Edit link'
                                    icon={<BsFillTrashFill />}
                                    onClick={() => deleteBrokerHandler(e._id)}
                                />
                            </Td>
                        </Tr>
                    ))}
                    
                </Tbody>
            </Table>
        </TableContainer>
        <AffiliateAddForm controls={{isOpen, onOpen, onClose}} />
        {editObject && <AffiliateEditForm controls={{isOpens, onOpens, onCloses}} editObject={editObject} />}
        </>
    );
}

export default AffiliateTable;