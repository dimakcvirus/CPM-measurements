import styled from 'styled-components'
import {Input} from "../../components/input/input";
import {useForm} from "react-hook-form";
import * as yup from "yup";
import {yupResolver} from "@hookform/resolvers/yup";

const addTaskSchema = yup.object({
    counterparty: yup.string().required("Заполните Контрагента"),
    phone: yup.string(),
    address: yup.string().required("Заполните Адрес"),
    dateOfMeasurement: yup.string().required("Заполните дату Замера"),
    comment: yup.string(),
    measurer: yup.string(),
})


const AddTaskContainer = ({calassName}) => {
    const {register, handleSubmit, reset, formState: {errors},} = useForm({resolver: yupResolver(addTaskSchema)})
    // const onSubmit = ({counterparty, phone, address, dateOfMeasurement, comment, measurer,}) => {
    //     console.log(phone, address, comment)
    // }
    const onSubmit=(data)=>{
        console.log(data)
    }
    return (<form onSubmit={handleSubmit(onSubmit)}>
        <h1></h1>
        <div>
            <div>
                <div>
                    <p>Контрагент</p>
                    <Input {...register('counterparty')}/>
                </div>
                <div>
                    <p>Телефон</p>
                    <Input {...register('phone')}/>
                </div>
                <div>
                    <p>Адрес</p>
                    <Input {...register('address')}/>
                </div>

            </div>
            <div>
                <div>
                    <p>Дата замера</p>
                    <Input {...register('dateOfMeasurement')}/>
                </div>
                <div>
                    <p>Комментарий</p>
                    <Input{...register("comment")}/>
                </div>
                <div>
                    <p>Замерщик</p>
                    <Input {...register('measurer')}/>
                </div>
            </div>
        </div>
        <button type='submit'>Создать</button>

    </form>)

}


export const AddTask = styled(AddTaskContainer)`

`
