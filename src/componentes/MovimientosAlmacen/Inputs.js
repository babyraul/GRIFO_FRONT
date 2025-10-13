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
    const [showCalendar, setShowCalendar] = useState(false);
    const timeoutRef = useRef(null);

    const formatDate = (date) => {
        if (!date) return '';
        const d = new Date(date);
        const day = String(d.getDate()).padStart(2, '0');
        const month = String(d.getMonth() + 1).padStart(2, '0');
        const year = d.getFullYear();
        return `${day}/${month}/${year}`;
    };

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

    const parseDate = (dateString) => {
        if (!dateString) return null;
        const parts = dateString.split('/');
        if (parts.length !== 3) return null;
        
        const day = parseInt(parts[0], 10);
        const month = parseInt(parts[1], 10) - 1;
        const year = parseInt(parts[2], 10);
        
        if (isNaN(day) || isNaN(month) || isNaN(year)) return null;
        
        return new Date(year, month, day);
    };

    const isValidFutureDate = (dateString) => {
        const date = parseDate(dateString);
        if (!date) return false;
        
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        
        return date > today;
    };

    const handleChange = useCallback((e) => {
        const newValue = e.target.value;
        
        let formattedValue = newValue.replace(/[^0-9/]/g, '');
        
        if (formattedValue.length > 10) {
            formattedValue = formattedValue.substring(0, 10);
        }
        
        if (formattedValue.length === 2 && !formattedValue.includes('/')) {
            formattedValue = formattedValue + '/';
        } else if (formattedValue.length === 5 && formattedValue.charAt(4) !== '/') {
            formattedValue = formattedValue.substring(0, 4) + '/' + formattedValue.substring(4);
        }
        
        setLocalValue(formattedValue);
        
        const valid = formattedValue.length === 10 ? isValidFutureDate(formattedValue) : true;
        setIsValid(valid);

        if (timeoutRef.current) {
            clearTimeout(timeoutRef.current);
        }

        setIsPending(true);

        timeoutRef.current = setTimeout(() => {
            if (valid && formattedValue.length === 10) {
                const parsedDate = parseDate(formattedValue);
                onValueChange(item, fieldName, parsedDate);
            } else if (formattedValue.length === 0) {
                onValueChange(item, fieldName, null);
            }
            setIsPending(false);
        }, 800);
    }, [item, onValueChange, fieldName]);

    const handleCalendarSelect = useCallback((date) => {
        const formattedDate = formatDate(date);
        setLocalValue(formattedDate);
        setIsValid(true);
        setShowCalendar(false);
        
        if (timeoutRef.current) {
            clearTimeout(timeoutRef.current);
        }
        
        setIsPending(true);
        timeoutRef.current = setTimeout(() => {
            onValueChange(item, fieldName, date);
            setIsPending(false);
        }, 300);
    }, [item, onValueChange, fieldName]);

    const generateCalendarDays = () => {
        const today = new Date();
        const currentMonth = today.getMonth();
        const currentYear = today.getFullYear();
        const firstDay = new Date(currentYear, currentMonth, 1);
        const lastDay = new Date(currentYear, currentMonth + 1, 0);
        const daysInMonth = lastDay.getDate();
        
        const days = [];
        
        for (let day = today.getDate() + 1; day <= daysInMonth; day++) {
            const date = new Date(currentYear, currentMonth, day);
            days.push({
                date,
                day,
                isCurrentMonth: true,
                isFuture: true
            });
        }
        
        const nextMonth = new Date(currentYear, currentMonth + 1, 1);
        for (let day = 1; day <= 7; day++) {
            const date = new Date(nextMonth.getFullYear(), nextMonth.getMonth(), day);
            days.push({
                date,
                day,
                isCurrentMonth: false,
                isFuture: true
            });
        }
        
        return days;
    };

    useEffect(() => {
        return () => {
            if (timeoutRef.current) {
                clearTimeout(timeoutRef.current);
            }
        };
    }, []);

    return (
        <div style={{ position: 'relative', display: 'inline-block' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                <input
                    type="text"
                    value={localValue}
                    onChange={handleChange}
                    className={className}
                    style={{
                        width: '100px',
                        textAlign: 'center',
                        border: !isValid ? '1px solid #dc3545' : isPending ? '1px solid #ffa500' : '1px solid #ccc',
                        borderRadius: '3px',
                        padding: '2px 4px',
                        fontSize: '13px',
                        backgroundColor: !isValid ? '#f8d7da' : isPending ? '#fff8e1' : 'white',
                        transition: 'border-color 0.2s ease, background-color 0.2s ease'
                    }}
                    placeholder="dd/mm/yyyy"
                    maxLength={10}
                />
                <button
                    type="button"
                    onClick={() => setShowCalendar(!showCalendar)}
                    style={{
                        background: '#007bff',
                        border: 'none',
                        borderRadius: '3px',
                        color: 'white',
                        padding: '2px 6px',
                        fontSize: '12px',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        width: '20px',
                        height: '20px'
                    }}
                    title="Seleccionar fecha"
                >
                    📅
                </button>
            </div>
            
            {isPending && (
                <div
                    style={{
                        position: 'absolute',
                        top: '50%',
                        right: '-25px',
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
            
            {!isValid && localValue.length === 10 && (
                <div
                    style={{
                        position: 'absolute',
                        top: '100%',
                        left: '0',
                        fontSize: '10px',
                        color: '#dc3545',
                        whiteSpace: 'nowrap',
                        marginTop: '2px'
                    }}
                >
                    Solo fechas futuras
                </div>
            )}
            
            {showCalendar && (
                <div
                    style={{
                        position: 'absolute',
                        top: '100%',
                        left: '0',
                        background: 'white',
                        border: '1px solid #ccc',
                        borderRadius: '5px',
                        padding: '10px',
                        boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
                        zIndex: 1000,
                        minWidth: '200px'
                    }}
                >
                    <div style={{ fontSize: '12px', marginBottom: '8px', fontWeight: 'bold' }}>
                        Seleccionar fecha futura
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '2px' }}>
                        {generateCalendarDays().map((dayInfo, index) => (
                            <button
                                key={index}
                                type="button"
                                onClick={() => handleCalendarSelect(dayInfo.date)}
                                style={{
                                    background: dayInfo.isCurrentMonth ? '#007bff' : '#6c757d',
                                    color: 'white',
                                    border: 'none',
                                    borderRadius: '3px',
                                    padding: '4px',
                                    fontSize: '11px',
                                    cursor: 'pointer',
                                    minHeight: '25px'
                                }}
                                title={formatDate(dayInfo.date)}
                            >
                                {dayInfo.day}
                            </button>
                        ))}
                    </div>
                    <button
                        type="button"
                        onClick={() => setShowCalendar(false)}
                        style={{
                            background: '#6c757d',
                            color: 'white',
                            border: 'none',
                            borderRadius: '3px',
                            padding: '4px 8px',
                            fontSize: '11px',
                            cursor: 'pointer',
                            marginTop: '8px',
                            width: '100%'
                        }}
                    >
                        Cerrar
                    </button>
                </div>
            )}
        </div>
    );
});

export { EditableNumericInput, EditableSelect, EditableAlphanumericInput, EditableDateInput };
