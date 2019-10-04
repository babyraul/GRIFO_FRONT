import React from 'react';

const PagosUI = () => {
    return (
        <>

        <div>
            Pagos
        </div>
        <div class="btn-group btn-group-toggle" data-toggle="buttons">
            <label class="btn btn-primary active">
                <input type="radio" name="options" id="option1" autocomplete="off" checked/> Factura
            </label>
            <label class="btn btn-primary">
                <input type="radio" name="options" id="option2" autocomplete="off"/> Boleta
            </label>
            <label class="btn btn-primary">
                <input type="radio" name="options" id="option3" autocomplete="off"/> Vale
            </label>
        </div>
        </>
    );
};

export default PagosUI;