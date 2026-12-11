import React, { useState, useEffect } from 'react';

const useApiFetch = function (currency) {
    useEffect(() => {
        fetch(`https://cdn.jsdelivr.net/gh/irfanokr/currency-api@main/v1/currencies/${currency}.json?.com`)
        .then(responce=>{
            return responce.body;
        })
        .then(data=>{
            return data
        })
    }, []);
    return 
}