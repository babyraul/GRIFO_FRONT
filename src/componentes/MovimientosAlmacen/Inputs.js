import React, { useState, useEffect, useRef, useCallback } from 'react'

const EditableInput = React.memo(({ item, initialValue, onValueChange, fieldName, step = "0.01", min = "0" }) => {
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

export { EditableInput, EditableSelect };
