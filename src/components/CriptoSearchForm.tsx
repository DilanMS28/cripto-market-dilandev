import { useCryptoStore } from "../store/store";
import { currencies } from "../data";


export default function CriptoSearchForm() {

    const cryptoCurrencies = useCryptoStore((state) => state.cryptoCurrencies)

    return (
        <form className="form">

            <div className="field">
                <label htmlFor="currency">Moneda:</label>
                <select name="currency" id="currency">

                    <option value="">-- Seleccione --</option>

                    {currencies.map(currency => (
                        <option key={currency.code} value={currency.code}>{currency.name}</option>
                    ))}

                </select>
            </div>

            <div className="field">
                <label htmlFor="criptcurrency">Criptomoneda:</label>
                <select name="criptcurrency" id="criptcurrency">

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
