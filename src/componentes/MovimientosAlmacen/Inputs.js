import React, { useState, useEffect, useRef, useCallback } from 'react'

const EditableNumericInput = React.memo(({ item, initialValue, onValueChange, fieldName, step = "0.01", min = "0" }) => {
    const [localValue, setLocalValue] = useState(initialValue);
    const [isPending, setIsPending] = useState(false);
    const timeoutRef = useRef(null);

    useEffect(() => {
        setLocalValue(initialValue);
    }, [initialValue]);

    const handleChange = useCallback((e) => {
        const newValue = e.target.value;
        setLocalValue(newValue);

        if (timeoutRef.current) {
            clearTimeout(timeoutRef.current);
        }

        setIsPending(true);

        timeoutRef.current = setTimeout(() => {
            onValueChange(item, fieldName, parseFloat(newValue) || 0);
            setIsPending(false);
        }, 1000);
    }, [item, onValueChange, fieldName]);

    useEffect(() => {
        return () => {
            if (timeoutRef.current) {
                clearTimeout(timeoutRef.current);
            }
        };
    }, []);

    return (
        <div style={{ position: 'relative', display: 'inline-block' }}>
            <input
                type="number"
                value={localValue}
                onChange={handleChange}
                style={{
                    width: '80px',
                    textAlign: 'right',
                    border: isPending ? '1px solid #ffa500' : '1px solid #ccc',
                    borderRadius: '3px',
                    padding: '2px 4px',
                    fontSize: '13px',
                    backgroundColor: isPending ? '#fff8e1' : 'white',
                    transition: 'border-color 0.2s ease, background-color 0.2s ease'
                }}
                step={step}
                min={min}
            />
            {isPending && (
                <div
                    style={{
                        position: 'absolute',
                        top: '50%',
                        right: '-20px',
                        transform: 'translateY(-50%)',
                        width: '12px',
                        height: '12px',
                        borderRadius: '50%',
                        border: '2px solid #ffa500',
                        borderTop: '2px solid transparent',
                        animation: 'spin 1s linear infinite'
                    }}
                />
            )}
            <style>
                {`
                    @keyframes spin {
                        0% { transform: translateY(-50%) rotate(0deg); }
                        100% { transform: translateY(-50%) rotate(360deg); }
                    }
                `}
            </style>
        </div>
    );
});

const EditableSelect = React.memo(({ item, initialValue, onValueChange, fieldName, options }) => {
    const [localValue, setLocalValue] = useState(initialValue);
    const [isPending, setIsPending] = useState(false);
    const timeoutRef = useRef(null);

    useEffect(() => {
        setLocalValue(initialValue);
    }, [initialValue]);

    const handleChange = useCallback((e) => {
        const newValue = e.target.value;
        setLocalValue(newValue);

        if (timeoutRef.current) {
            clearTimeout(timeoutRef.current);
        }

        setIsPending(true);

        timeoutRef.current = setTimeout(() => {
            onValueChange(item, fieldName, parseFloat(newValue) || 0);
            setIsPending(false);
        }, 1000);
    }, [item, onValueChange, fieldName]);

    useEffect(() => {
        return () => {
            if (timeoutRef.current) {
                clearTimeout(timeoutRef.current);
            }
        };
    }, []);

    return (
        <div style={{ position: 'relative', display: 'inline-block' }}>
            <select className="form-control w-100" value={localValue} onChange={handleChange}>
                {options.map(option => (
                    <option key={option.value} value={option.value}>{option.label}</option>
                ))}
            </select>
        </div>
    );
});

const EditableAlphanumericInput = React.memo(({ item, initialValue, onValueChange, fieldName, className = '', maxLength = 50 }) => {
    const [localValue, setLocalValue] = useState(initialValue);
    const [isPending, setIsPending] = useState(false);
    const timeoutRef = useRef(null);

    useEffect(() => {
        setLocalValue(initialValue);
    }, [initialValue]);

    const handleChange = useCallback((e) => {
        const newValue = e.target.value;
        
        const alphanumericValue = newValue.replace(/[^a-zA-Z0-9]/g, '');
        
        setLocalValue(alphanumericValue);

        if (timeoutRef.current) {
            clearTimeout(timeoutRef.current);
        }

        setIsPending(true);

        timeoutRef.current = setTimeout(() => {
            onValueChange(item, fieldName, alphanumericValue);
            setIsPending(false);
        }, 1000);
    }, [item, onValueChange, fieldName]);

    useEffect(() => {
        return () => {
            if (timeoutRef.current) {
                clearTimeout(timeoutRef.current);
            }
        };
    }, []);

    return (
        <div style={{ position: 'relative', display: 'inline-block' }}>
            <input
                type="text"
                value={localValue}
                onChange={handleChange}
                maxLength={maxLength}
                className={className}
                style={{
                    width: '120px',
                    textAlign: 'left',
                    border: isPending ? '1px solid #ffa500' : '1px solid #ccc',
                    borderRadius: '3px',
                    padding: '2px 4px',
                    fontSize: '13px',
                    backgroundColor: isPending ? '#fff8e1' : 'white',
                    transition: 'border-color 0.2s ease, background-color 0.2s ease'
                }}
                placeholder="Solo letras y números"
            />
            {isPending && (
                <div
                    style={{
                        position: 'absolute',
                        top: '50%',
                        right: '-20px',
                        transform: 'translateY(-50%)',
                        width: '12px',
                        height: '12px',
                        borderRadius: '50%',
                        border: '2px solid #ffa500',
                        borderTop: '2px solid transparent',
                        animation: 'spin 1s linear infinite'
                    }}
                />
            )}
        </div>
    );
});

const EditableDateInput = React.memo(({ item, initialValue, onValueChange, fieldName, className = '' }) => {
    const [localValue, setLocalValue] = useState('');
    const [isPending, setIsPending] = useState(false);
    const [isValid, setIsValid] = useState(true);
    const [errorMessage, setErrorMessage] = useState('');
    const timeoutRef = useRef(null);

    // Formatea un objeto Date a string dd/mm/yyyy
    const formatDate = (date) => {
        if (!date) return '';
        const d = new Date(date);
        const day = String(d.getDate()).padStart(2, '0');
        const month = String(d.getMonth() + 1).padStart(2, '0');
        const year = d.getFullYear();
        return `${day}/${month}/${year}`;
    };

    // Inicializa el valor local desde initialValue
    useEffect(() => {
        if (initialValue) {
            if (initialValue instanceof Date) {
                setLocalValue(formatDate(initialValue));
            } else if (typeof initialValue === 'string' && initialValue.includes('/')) {
                setLocalValue(initialValue);
            } else {
                const parsedDate = new Date(initialValue);
                if (!isNaN(parsedDate.getTime())) {
                    setLocalValue(formatDate(parsedDate));
                } else {
                    setLocalValue('');
                }
            }
        } else {
            setLocalValue('');
        }
    }, [initialValue]);

    // Valida que el día sea válido para el mes y año dados
    const isValidDay = (day, month, year) => {
        if (day < 1) return false;
        
        const daysInMonth = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
        
        // Año bisiesto
        if (month === 2) {
            const isLeapYear = (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0);
            return day <= (isLeapYear ? 29 : 28);
        }
        
        return day <= daysInMonth[month - 1];
    };

    // Valida la fecha completa
    const validateDate = (dateString) => {
        if (!dateString || dateString.length !== 10) {
            return { valid: false, message: '' };
        }

        const parts = dateString.split('/');
        if (parts.length !== 3) {
            return { valid: false, message: 'Formato inválido' };
        }

        const day = parseInt(parts[0], 10);
        const month = parseInt(parts[1], 10);
        const year = parseInt(parts[2], 10);

        // Validar que sean números válidos
        if (isNaN(day) || isNaN(month) || isNaN(year)) {
            return { valid: false, message: 'Fecha inválida' };
        }

        // Validar mes
        if (month < 1 || month > 12) {
            return { valid: false, message: 'Mes inválido (1-12)' };
        }

        // Validar año
        if (year < 1900 || year > 2100) {
            return { valid: false, message: 'Año inválido (1900-2100)' };
        }

        // Validar día según el mes
        if (!isValidDay(day, month, year)) {
            return { valid: false, message: 'Día inválido para este mes' };
        }

        // Crear la fecha y verificar que sea válida
        const date = new Date(year, month - 1, day);
        if (date.getDate() !== day || date.getMonth() !== month - 1 || date.getFullYear() !== year) {
            return { valid: false, message: 'Fecha inválida' };
        }

        // Validar que sea fecha futura
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        
        if (date <= today) {
            return { valid: false, message: 'Debe ser una fecha futura' };
        }

        return { valid: true, message: '', date };
    };

    // Aplica la máscara de fecha
    const applyMask = (value) => {
        // Eliminar todo excepto números
        const numbers = value.replace(/\D/g, '');
        
        // Aplicar formato dd/mm/yyyy
        let formatted = '';
        
        if (numbers.length > 0) {
            // Día (máximo 2 dígitos)
            formatted = numbers.substring(0, 2);
            
            if (numbers.length > 2) {
                // Agregar slash después del día
                formatted += '/' + numbers.substring(2, 4);
            }
            
            if (numbers.length > 4) {
                // Agregar slash después del mes
                formatted += '/' + numbers.substring(4, 8);
            }
        }
        
        return formatted;
    };

    const handleChange = useCallback((e) => {
        const newValue = e.target.value;
        
        // Permitir borrar completamente
        if (newValue === '') {
            setLocalValue('');
            setIsValid(true);
            setErrorMessage('');
            
            if (timeoutRef.current) {
                clearTimeout(timeoutRef.current);
            }
            
            setIsPending(true);
            timeoutRef.current = setTimeout(() => {
                onValueChange(item, fieldName, null);
                setIsPending(false);
            }, 800);
            return;
        }

        // Aplicar la máscara
        const maskedValue = applyMask(newValue);
        setLocalValue(maskedValue);

        // Validar solo si la fecha está completa
        if (maskedValue.length === 10) {
            const validation = validateDate(maskedValue);
            setIsValid(validation.valid);
            setErrorMessage(validation.message);

            if (timeoutRef.current) {
                clearTimeout(timeoutRef.current);
            }

            setIsPending(true);

            timeoutRef.current = setTimeout(() => {
                if (validation.valid) {
                    onValueChange(item, fieldName, validation.date);
                }
                setIsPending(false);
            }, 800);
        } else {
            // Mientras está incompleta, no mostrar error
            setIsValid(true);
            setErrorMessage('');
        }
    }, [item, onValueChange, fieldName]);

    const handleKeyDown = useCallback((e) => {
        // Permitir teclas de control
        const allowedKeys = ['Backspace', 'Delete', 'Tab', 'ArrowLeft', 'ArrowRight', 'Home', 'End'];
        
        if (allowedKeys.includes(e.key)) {
            return;
        }

        // Solo permitir números
        if (!/^\d$/.test(e.key)) {
            e.preventDefault();
        }
    }, []);

    useEffect(() => {
        return () => {
            if (timeoutRef.current) {
                clearTimeout(timeoutRef.current);
            }
        };
    }, []);

    return (
        <div style={{ position: 'relative', display: 'inline-block' }}>
            <input
                type="text"
                value={localValue}
                onChange={handleChange}
                onKeyDown={handleKeyDown}
                className={className}
                style={{
                    width: '100px',
                    textAlign: 'center',
                    border: !isValid ? '1px solid #dc3545' : isPending ? '1px solid #ffa500' : '1px solid #ccc',
                    borderRadius: '3px',
                    padding: '4px 6px',
                    fontSize: '13px',
                    backgroundColor: !isValid ? '#f8d7da' : isPending ? '#fff8e1' : 'white',
                    transition: 'border-color 0.2s ease, background-color 0.2s ease',
                    fontFamily: 'monospace'
                }}
                placeholder="dd/mm/yyyy"
                maxLength={10}
            />
            
            {isPending && (
                <div
                    style={{
                        position: 'absolute',
                        top: '50%',
                        right: '-20px',
                        transform: 'translateY(-50%)',
                        width: '12px',
                        height: '12px',
                        borderRadius: '50%',
                        border: '2px solid #ffa500',
                        borderTop: '2px solid transparent',
                        animation: 'spin 1s linear infinite'
                    }}
                />
            )}
            
            {!isValid && errorMessage && (
                <div
                    style={{
                        position: 'absolute',
                        top: '100%',
                        left: '0',
                        fontSize: '10px',
                        color: '#dc3545',
                        whiteSpace: 'nowrap',
                        marginTop: '2px',
                        backgroundColor: 'white',
                        padding: '2px 4px',
                        borderRadius: '2px',
                        boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
                    }}
                >
                    {errorMessage}
                </div>
            )}
        </div>
    );
});

export { EditableNumericInput, EditableSelect, EditableAlphanumericInput, EditableDateInput };
