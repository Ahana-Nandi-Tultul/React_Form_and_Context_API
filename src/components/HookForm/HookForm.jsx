import React from 'react';
import useInputField from '../../hooks/useInputField';

const HookForm = () => {

    const [name, nameOnChange] = useInputField('')
    const [email, emailOnChange] = useInputField('');
    const [password, passwordOnChange] = useInputField('');
    const handleOnSubmit = e => {
        e.preventDefault();
        console.log("submited", name, email, password);
    }
    return (
        <div>
            <form onSubmit={handleOnSubmit}>
                <input type="text" onChange={nameOnChange}  defaultValue={name} name="name" placeholder='Name'/>
                <br/>
                <input type="email" name="email"  onChange={emailOnChange} defaultValue={email}
                placeholder = "Email"  />
                <br/>
                <input type="password" name="password"  onChange={passwordOnChange} defaultValue={password}
                placeholder= "Password" />
                <br/>
                <input type="submit" value="Submit" />
            </form>
        </div>
    );
};

export default HookForm;