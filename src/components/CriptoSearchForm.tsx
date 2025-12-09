import { useCryptoStore } from "../store/store";
import { currencies } from "../data";
import { useState, type ChangeEvent, type FormEvent } from "react";
import type { Pair } from "../types";
import ErrorMessage from "./ErrorMessage";


export default function CriptoSearchForm() {

    const cryptoCurrencies = useCryptoStore((state) => state.cryptoCurrencies);
    const fetchData = useCryptoStore((state) => state.fetchData);

    const [pair, setPair] = useState<Pair>({
        currency: "",
        criptoCurrency: "",
    });

    const [error, setError] = useState("");

    const handleChange = (e: ChangeEvent<HTMLSelectElement>)=>{
        setPair({
            ...pair,
            [e.target.name]: e.target.value
        })
    }

    const handleSubmit = (e: FormEvent<HTMLFormElement>) =>{
        e.preventDefault();

        if(Object.values(pair).includes("")){
            setError("Todos los campos son obligatorios");
            return;
        }

        //pasa la validación
        setError("");
        fetchData(pair);

        //consultar la api

    }

    return (
        <form onSubmit={handleSubmit} className="form">

            {error && <ErrorMessage>{error}</ErrorMessage>}

            <div className="field">
                <label htmlFor="currency">Moneda:</label>
                <select name="currency" id="currency" value={pair.currency} onChange={handleChange}>

                    <option value="">-- Seleccione --</option>

                    {currencies.map(currency => (
                        <option key={currency.code} value={currency.code}>{currency.name}</option>
                    ))}

                </select>
            </div>

            <div className="field">
                <label htmlFor="criptoCurrency">Criptomoneda:</label>
                <select name="criptoCurrency" id="criptoCurrency" value={pair.criptoCurrency} onChange={handleChange}>

                    <option value="">-- Seleccione --</option>

                    {cryptoCurrencies.map(crypto => (
                        <option key={crypto.CoinInfo.Name} value={crypto.CoinInfo.Name}>{crypto.CoinInfo.FullName}</option>
                    ))}

                </select>
            </div>

            <input type="submit" value="Cotizar" />

        </form>
    )
}
