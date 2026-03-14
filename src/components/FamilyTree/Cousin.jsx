import React from 'react';
import Special from './Special';
import Friend from './Friend';

const Cousin = ({name}) => {
    return (
        <div>
            <h3>{name}</h3>
            {
                name ==="Zarina" && <Special></Special>
            }
            {
                name ==="Zom Zom" && <Friend></Friend>
            }
        </div>
    );
};

export default Cousin;