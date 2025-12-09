import { useMemo } from "react";
import { useCryptoStore } from "../store/store"
import Spinner from "./Spinner";



export default function CryptoPriceDisplay() {
    const result = useCryptoStore(state => state.result);
    const loading = useCryptoStore(state => state.loading);
    const hasResult = useMemo(() => !Object.values(result).includes(""), [result])

    return (
        <div className="result-wrapper">
            {loading ? <Spinner /> : hasResult && (
                <>
                    <h2 className="">Cotización</h2>
                    <div className="result">
                        <img src={`https://cryptocompare.com/${result.IMAGEURL}`} alt="Imagen Criptomoneda" />
                        <div className="">
                            <p>El precio es de: <span className="">{result.PRICE}</span></p>
                            <p>Precio más alto del día: <span className="">{result.HIGHDAY}</span></p>
                            <p>Precio más bajo del día: <span className="">{result.LOWDAY}</span></p>
                            <p>Variación últimas 24h: <span className="">{result.CHANGEPCT24HOUR}</span></p>
                            <p>Última actualización: <span className="">{result.LASTUPDATE}</span></p>
                        </div>
                    </div>
                </>
            )}
        </div>
    )
}
