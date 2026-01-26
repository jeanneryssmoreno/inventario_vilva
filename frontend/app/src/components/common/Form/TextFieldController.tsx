import { Controller } from 'react-hook-form';
import type { Control, FieldValues, Path, RegisterOptions } from 'react-hook-form';
import TextField from '@mui/material/TextField';
import type { TextFieldProps } from '@mui/material/TextField';

type TextFieldControllerProps<T extends FieldValues> = {
    name: Path<T>;
    control: Control<T>;
    label: string;
    rules?: RegisterOptions<T>;
    textFieldProps?: Omit<TextFieldProps, 'name' | 'label'>;
};

/**
 * TextField integrado con React Hook Form
 * Maneja automáticamente validaciones y mensajes de error
 */
function TextFieldController<T extends FieldValues>({
    name,
    control,
    label,
    rules,
    textFieldProps,
}: TextFieldControllerProps<T>) {
    return (
        <Controller
            name={name}
            control={control}
            rules={rules}
            render={({ field, fieldState: { error } }) => (
                <TextField
                    {...field}
                    {...textFieldProps}
                    label={label}
                    error={!!error}
                    helperText={error?.message}
                    fullWidth
                />
            )}
        />
    );
}

export default TextFieldController;
