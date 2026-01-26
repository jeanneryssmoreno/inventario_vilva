import { Controller } from 'react-hook-form';
import type { Control, FieldValues, Path, RegisterOptions } from 'react-hook-form';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import Select from '@mui/material/Select';
import type { SelectProps } from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import FormHelperText from '@mui/material/FormHelperText';

export interface SelectOption {
    value: string | number;
    label: string;
}

type SelectControllerProps<T extends FieldValues> = {
    name: Path<T>;
    control: Control<T>;
    label: string;
    options: SelectOption[];
    rules?: RegisterOptions<T>;
    selectProps?: Omit<SelectProps, 'name' | 'label'>;
};

/**
 * Select integrado con React Hook Form
 * Maneja automáticamente validaciones y mensajes de error
 */
function SelectController<T extends FieldValues>({
    name,
    control,
    label,
    options,
    rules,
    selectProps,
}: SelectControllerProps<T>) {
    return (
        <Controller
            name={name}
            control={control}
            rules={rules}
            render={({ field, fieldState: { error } }) => (
                <FormControl fullWidth error={!!error}>
                    <InputLabel>{label}</InputLabel>
                    <Select
                        {...field}
                        {...selectProps}
                        label={label}
                    >
                        {options.map((option) => (
                            <MenuItem key={option.value} value={option.value}>
                                {option.label}
                            </MenuItem>
                        ))}
                    </Select>
                    {error && <FormHelperText>{error.message}</FormHelperText>}
                </FormControl>
            )}
        />
    );
}

export default SelectController;
