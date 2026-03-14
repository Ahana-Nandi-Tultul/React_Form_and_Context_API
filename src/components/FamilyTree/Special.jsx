import React, { useContext } from 'react';
import { AssestContext } from './FamilyTree';

const Special = ({name, asset}) => {
    const newAssest = useContext(AssestContext);
    // console.log(newAssest);
    return (
        <div>
            <h2>Special: {name}</h2>
            <p>{asset}</p>
            <p>New Asest: {newAssest}</p>
        </div>
    );
};

export default Special;