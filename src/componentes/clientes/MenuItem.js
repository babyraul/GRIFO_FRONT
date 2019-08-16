import React from 'react'

function MenuItem(props){
    
    return(
            <ul>
                <li>Lista 1</li>
                    <ul>
                        <li>Lista 1.1</li>
                        <li>Lista 1.1</li>
                    </ul>
                <li>Lista 2</li>
                    <ul>
                        <li>Lista 2.1</li>
                        <li>Lista 2.1</li>
                    </ul>
                <li>Lista 3</li>
                    <ul>
                        <li>Lista 3.1</li>
                        <li>Lista 3.1</li>
                    </ul>
            </ul>
    )
}
export default MenuItem