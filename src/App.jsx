import { useState, useCallback } from "react";
import "./App.css";

function App() {
    const [length, setLength] = useState(12);
    const [numberAllowed, setNumberAllowed] = useState(true);
    const [charAllowed, setCharAllowed] = useState(true);
    const [password, setPassword] = useState("");
    const [copied, setCopied] = useState(false);

    const generatePassword = useCallback(() => {
        let pass = "";
        let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

        if (numberAllowed) str += "0123456789";

        if (charAllowed) str += "!@#$%^&*()_+-=[]{}|;:,.<>?";

        if (str.length === 0) return;

        const randomValues = new Uint32Array(length);
        crypto.getRandomValues(randomValues);

        for (let i = 0; i < length; i++) {
            pass += str[randomValues[i] % str.length];
        }

        setPassword(pass);
        setCopied(false);
    }, [length, numberAllowed, charAllowed]);

    const copyPassword = async () => {
        if (!password) return;

        try {
            await navigator.clipboard.writeText(password);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch (error) {
            console.error("Copy failed:", error);
        }
    };

    return (
        <div className="container">
            <div className="password-box">
                <h1>Password Generator</h1>

                <div className="input-box">
                    <input
                        type="text"
                        value={password}
                        placeholder="Your password"
                        readOnly
                    />

                    <button onClick={copyPassword}>
                        {copied ? "Copied!" : "Copy"}
                    </button>
                </div>

                <div className="settings">

                    <div className="setting">
                        <label>Password Length: {length}</label>

                        <input
                            type="range"
                            min="6"
                            max="30"
                            value={length}
                            onChange={(e) => setLength(Number(e.target.value))}
                        />
                    </div>

                    <div className="checkbox">
                        <input
                            type="checkbox"
                            checked={numberAllowed}
                            onChange={() => setNumberAllowed(!numberAllowed)}
                        />
                        <label>Include Numbers</label>
                    </div>

                    <div className="checkbox">
                        <input
                            type="checkbox"
                            checked={charAllowed}
                            onChange={() => setCharAllowed(!charAllowed)}
                        />
                        <label>Include Special Characters</label>
                    </div>

                </div>

                <button className="generate-btn" onClick={generatePassword}>
                    Generate Password
                </button>

            </div>
        </div>
    );
}

export default App;