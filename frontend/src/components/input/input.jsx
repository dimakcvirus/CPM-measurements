//компонента для всех инпутов
// forwardRef — нужен, потому что это кастомный инпут.
// Он передаёт ссылку (ref) от useForm к настоящему <input> внутри.
// Без этого react-hook-form не сможет "видеть" поле, отслеживать ввод,
// проверять ошибки через YUP и сбрасывать значения (reset).
import React, { forwardRef } from "react";
import styled from "styled-components";

const InputComponent = forwardRef(({ ...props }, ref) => {
    return <input ref={ref} {...props} />;
});


export const Input = styled(InputComponent)`
`

