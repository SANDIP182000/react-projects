import { useState, useEffect } from "react";

function CurrencyConverter() {
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [amount, setAmount] = useState();
  const [result, setResult] = useState();
  const [inr, setInr] = useState("In Indian Currency");

  
  const apiFetching = ()=>{

    fetch(`https://cdn.jsdelivr.net/gh/irfanokr/currency-api@main/v1/currencies/${from}.json?.com`)
    .then((responce)=>{
      return responce.json();
    })
    .then((data)=>{
      if (amount) {
        const curr_value = data[from][to];
        const last_value = curr_value * amount;
        setResult(last_value)
        
        const inr_value = data[from]["inr"];
        const last_inr_value = inr_value * amount;
        setInr(last_inr_value)
      }
      else{
        throw new Error("")
      }

    })
    .catch((err)=>{
      console.log(err);
    });
    
  }

  const styles = {
    page: {
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      background: "linear-gradient(135deg, #6b7fcc 0%, #8b6bbf 100%)",
      fontFamily: "'Segoe UI', Arial, sans-serif",
      padding: "24px",
    },
    card: {
      background: "#ffffff",
      borderRadius: "20px",
      padding: "36px 40px 32px",
      width: "100%",
      maxWidth: "560px",
      boxShadow: "0 8px 32px rgba(0,0,0,0.18)",
    },
    title: {
      textAlign: "center",
      fontSize: "24px",
      fontWeight: "700",
      color: "#1a1a2e",
      marginBottom: "28px",
      letterSpacing: "0.3px",
    },
    mainRow: {
      display: "flex",
      alignItems: "flex-start",
      gap: "12px",
      marginBottom: "16px",
    },
    col: {
      flex: 1,
      display: "flex",
      flexDirection: "column",
      gap: "8px",
    },
    label: {
      fontSize: "11px",
      fontWeight: "700",
      color: "#888",
      letterSpacing: "1.2px",
      textTransform: "uppercase",
    },
    select: {
      width: "100%",
      padding: "12px 14px",
      borderRadius: "10px",
      border: "1.5px solid #e0e0e0",
      fontSize: "15px",
      fontWeight: "600",
      color: "#222",
      background: "#fafafa",
      cursor: "pointer",
      outline: "none",
      appearance: "none",
      WebkitAppearance: "none",
      backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%23888' stroke-width='1.8' fill='none' stroke-linecap='round'/%3E%3C/svg%3E")`,
      backgroundRepeat: "no-repeat",
      backgroundPosition: "right 14px center",
      paddingRight: "36px",
      boxSizing: "border-box",
    },
    amountInput: {
      width: "100%",
      padding: "12px 14px",
      borderRadius: "10px",
      border: "1.5px solid #e0e0e0",
      fontSize: "15px",
      color: "#222",
      background: "#fafafa",
      outline: "none",
      boxSizing: "border-box",
    },
    resultBox: {
      width: "100%",
      padding: "12px 14px",
      borderRadius: "10px",
      border: "1.5px solid #e0e0e0",
      fontSize: "15px",
      color: "#222121",
      background: "#f4f4ff",
      boxSizing: "border-box",
      minHeight: "46px",
    },
    swapWrapper: {
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      marginTop: "34px",
      flexShrink: 0,
    },
    swapBtn: {
      width: "42px",
      height: "42px",
      borderRadius: "50%",
      border: "1.5px solid #ddd",
      background: "#f0f0ff",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "18px",
      cursor: "pointer",
    },
    wordsSection: {
      marginBottom: "20px",
      textAlign: "center",
    },
    wordsLabel: {
      marginLeft: "1%",
      fontSize: "12px",
      fontWeight: "700",
      color: "#888",
      letterSpacing: "1px",
      textTransform: "uppercase",
      marginBottom: "6px",
    },
    wordsBox: { 
      marginLeft: "27%",
      padding: "4px 0px",
      borderRadius: "10px",
      border: "1.5px solid #767171",
      fontSize: "20px",
      fontWeight: "bold",
      color: "#282727",
      background: "#fafafa",
      textAlign: "center",
      minHeight: "35px",
      width: "230px",
    },
    convertBtn: {
      width: "100%",
      padding: "15px",
      borderRadius: "12px",
      border: "none",
      background: "linear-gradient(135deg, #6b7fcc, #8b6bbf)",
      color: "#fff",
      fontSize: "16px",
      fontWeight: "700",
      cursor: "pointer",
      letterSpacing: "0.5px",
    },
  };

  const currencies = {
    "Select Currency": 0,
    "usd": 0.0103760244,
    "aed": 0.0381059497,
    "afn": 0.6614376588,
    "all": 0.8504434287,
    "amd": 3.8192923726,
    "ang": 0.0185730837,
    "aoa": 9.6191188253,
    "ars": 14.4742842997,
    "aud": 0.0144800845,
    "awg": 0.0185730837,
    "azn": 0.0176276619,
    "bam": 0.0174211375,
    "bbd": 0.0207520489,
    "bdt": 1.2747927374,
    "bgn": 0.0174211375,
    "bhd": 0.0039013852,
    "bif": 30.9609546154,
    "bmd": 0.0103760244,
    "bnd": 0.0132682894,
    "bob": 0.0718909908,
    "brl": 0.0523293729,
    "bsd": 0.0103760244,
    "btn": 0.9999979455,
    "bwp": 0.1433203316,
    "byn": 0.0285772003,
    "bzd": 0.0207520489,
    "cad": 0.0142547899,
    "cdf": 23.3532435234,
    "chf": 0.0081433322,
    "clf": 0.0002385344,
    "clp": 9.4286029702,
    "cnh": 0.0705528676,
    "cny": 0.0706877766,
    "cop": 39.3374558005,
    "crc": 4.7204046056,
    "cup": 0.2490245863,
    "cve": 0.9821621821,
    "czk": 0.2165141775,
    "djf": 1.8440374373,
    "dkk": 0.0664788876,
    "dop": 0.6177382952,
    "dzd": 1.3744645686,
    "egp": 0.5532669608,
    "ern": 0.1556403664,
    "etb": 1.619064818,
    "eur": 0.0089072152,
    "fjd": 0.0227621234,
    "fkp": 0.0077365506,
    "fok": 0.0664764077,
    "gbp": 0.0077364572,
    "gel": 0.0277537383,
    "ggp": 0.0077365506,
    "ghs": 0.1187341549,
    "gip": 0.0077365506,
    "gmd": 0.7697105087,
    "gnf": 90.972070108,
    "gtq": 0.0790732645,
    "gyd": 2.1699431558,
    "hkd": 0.0812505799,
    "hnl": 0.2757904855,
    "hrk": 0.0671119704,
    "htg": 1.357582559,
    "huf": 3.2107015182,
    "idr": 183.3108483431,
    "ils": 0.0301290281,
    "imp": 0.0077365506,
    "inr": 1.0,
    "iqd": 13.6030633178,
    "irr": 12652.2856138517,
    "isk": 1.277010872,
    "jep": 0.0077365506,
    "jmd": 1.6375251351,
    "jod": 0.0073566013,
    "jpy": 1.6477909973,
    "kes": 1.3411481606,
    "kgs": 0.9078610068,
    "khr": 41.8738478592,
    "kid": 0.0144807589,
    "kmf": 4.3820987493,
    "krw": 15.5061213771,
    "kwd": 0.0031987416,
    "kyd": 0.0086466836,
    "kzt": 4.8568470026,
    "lak": 226.3170093774,
    "lbp": 928.65418626,
    "lkr": 3.3835082285,
    "lrd": 1.8985555702,
    "lsl": 0.172193674,
    "lyd": 0.0658668889,
    "mad": 0.0955442695,
    "mdl": 0.1787734846,
    "mga": 43.5762981968,
    "mkd": 0.5492083581,
    "mmk": 21.7708643226,
    "mnt": 36.8852716546,
    "mop": 0.0836881052,
    "mru": 0.4156600107,
    "mur": 0.4900507,
    "mvr": 0.1601614285,
    "mwk": 18.0870413354,
    "mxn": 0.1792885089,
    "myr": 0.0412264042,
    "mzn": 0.6606056573,
    "nad": 0.172193674,
    "ngn": 14.2091555529,
    "nio": 0.3814230522,
    "nok": 0.096140424,
    "npr": 1.599996715,
    "nzd": 0.0176667172,
    "omr": 0.0039895503,
    "pab": 0.0103760244,
    "pen": 0.0355934992,
    "pgk": 0.045238626,
    "php": 0.6401698489,
    "pkr": 2.8917561926,
    "pln": 0.0377740622,
    "pyg": 63.3371295886,
    "qar": 0.0377687289,
    "ron": 0.0464103594,
    "rsd": 1.0460943679,
    "rub": 0.7526294454,
    "rwf": 15.2187164887,
    "sar": 0.0389100916,
    "sbd": 0.0822626573,
    "scr": 0.1535412033,
    "sdg": 4.7131442419,
    "sek": 0.0974274453,
    "sgd": 0.0132682997,
    "shp": 0.0077365506,
    "sle": 0.254978816,
    "sll": 254.9788152398,
    "sos": 5.9279202278,
    "srd": 0.3853986053,
    "ssp": 48.9501794772,
    "stn": 0.2182285665,
    "syp": 1.1646313783,
    "szl": 0.172193674,
    "thb": 0.337727175,
    "tjs": 0.0966993285,
    "tmt": 0.036314581,
    "tnd": 0.0300924942,
    "top": 0.0242439027,
    "try": 0.4730455684,
    "ttd": 0.0700537082,
    "tvd": 0.0144807589,
    "twd": 0.3278308031,
    "tzs": 26.7458289679,
    "uah": 0.4579339368,
    "ugx": 38.6997166079,
    "uyu": 0.4157342097,
    "uzs": 124.1250558619,
    "ves": 5.3743853269,
    "vnd": 272.4329428566,
    "vuv": 1.224671175,
    "wst": 0.027874401,
    "xaf": 5.8427983324,
    "xcd": 0.028015266,
    "xcg": 0.0185730837,
    "xdr": 0.0075778285,
    "xof": 5.8427983324,
    "xpf": 1.0629245701,
    "yer": 2.4729953173,
    "zar": 0.1721771242,
    "zmw": 0.1962337086,
    "zwg": 0.2689299515,
    "zwl": 0.2689299515
  }
  const currenciesArr = Object.keys(currencies);

  return (
    <div id="cc-page" style={styles.page}>
      <div id="cc-card" className="cc-card" style={styles.card}>

        {/* ── Title ── */}
        <h1 id="cc-title" className="cc-title" style={styles.title}>
          Currency Converter
        </h1>

        {/* ── FROM / SWAP / TO ── */}
        <div id="cc-main-row" className="cc-main-row" style={styles.mainRow}>

          {/* FROM */}
          <div id="cc-from-col" className="cc-col cc-from-col" style={styles.col}>
            <label
              id="cc-from-label"
              className="cc-label"
              htmlFor="cc-from-select"
              style={styles.label}
              value="" 
              selected disabled
            >
              FROM
            </label>
            <select
              onClick={e=>setFrom(e.target.value)}
              id="cc-from-select"
              className="cc-select cc-from-select"
              style={styles.select}
              

            >
              {currenciesArr.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
            <input
              onBlur={(e)=>setAmount(Number(e.target.value))}
              id="cc-amount-input"
              className="cc-amount-input"
              type="number"
              placeholder="Amount"
              style={styles.amountInput}
              min="0"
            />
          </div>

          {/* Swap */}
          <div style={styles.swapWrapper}>
            <div onClick={()=>{
              setResult(amount)
              setAmount(result);
            }}
              id="cc-swap-btn"
              className="cc-swap-btn"
              style={styles.swapBtn}
              title="Swap currencies"
            >
              ⇄
            </div>
          </div>

          {/* TO */}
          <div id="cc-to-col" className="cc-col cc-to-col" style={styles.col}>
            <label
              id="cc-to-label"
              className="cc-label"
              htmlFor="cc-to-select"
              style={styles.label}
              value="" 
              selected disabled
            >
              TO
            </label>
            <select
              onClick={e=>setTo(e.target.value)}
              id="cc-to-select"
              className="cc-select cc-to-select"
              style={styles.select}
              
            >
              {currenciesArr.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
            <div
              id="cc-result-box"
              className="cc-result-box"
            >
              <input className="cc-result-box" style={styles.amountInput} type="text" placeholder="Result" value={result} readOnly />
              
            </div>
          </div>
        </div>

        {/* ── In Words ── */}
        <div id="cc-words-section" className="cc-words-section" style={styles.wordsSection}>
          <div id="cc-words-label" className="cc-words-label" style={styles.wordsLabel}>
            INR
          </div>
          <div id="cc-words-box" className="cc-words-box" style={styles.wordsBox}>
            {inr}
          </div>
        </div>

        {/* ── Convert Button ── */}
        <button
          onClick={apiFetching}
          id="cc-convert-btn"
          className="cc-convert-btn"
          style={styles.convertBtn}
        >
          Convert {from} to {to}
        </button>

      </div>
    </div>
  );
}


export default CurrencyConverter;