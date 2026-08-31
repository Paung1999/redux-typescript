import {TextField, Button} from "@mui/material";
import Link from 'next/link'
import {useForm, Controller} from "react-hook-form";
import {LoginFormData, loginSchema} from "@/app/schema/loginSchema";
import {zodResolver} from "@hookform/resolvers/zod";

export default function FormDemo()
{
    const {
        register,
        handleSubmit,
        control,
        formState:{errors}
    } = useForm<LoginFormData>({
        resolver: zodResolver(loginSchema)
    });
    const onSubmit = (data:LoginFormData) => console.log(data);
    return(
        <form onSubmit={handleSubmit(onSubmit)}>
            <div>
                <Controller
                    name='username'
                    control={control}
                    rules={{required: 'username is required'}}
                    render={({field,fieldState:{error}}) =>(
                        <TextField
                            label='username'
                            fullWidth
                            margin ='normal'
                            {...register('username')}
                            error={!!errors.username}
                            helperText={errors.username?.message}
                        />
                    )}
                />
            </div>

            <div>
                <TextField
                    label='password'
                    type='password'
                    fullWidth
                    margin ='normal'
                    {...register('password')}
                    error={!!errors.password}
                    helperText={errors.password?.message}
                />
            </div>

            <Button type={'submit'} variant={'contained'}>
                Login
            </Button>
        </form>
    )
}