import { useUser } from "../context/UserContext";
import { useRef, useState } from "react";

function Settings() {
    const { userName, setUserName, avatar, setAvatar } = useUser();
    const [error, setError] = useState("");
    const fileInputRef = useRef();

    function handleAvatarChange(event) {
        const file = event.target.files[0];
        if (!file) return;

        if (!file.type.startsWith("image/")) {
            setError("Выберите файл изображения");
            event.target.value = "";
            return;
        }

        if (file.size > 1024 * 1024) {
            setError("Размер изображения не должен превышать 1 МБ");
            event.target.value = "";
            return;
        }

        const reader = new FileReader();
        reader.onload = () => {
            setAvatar(reader.result);
            setError("");
        };
        reader.onerror = () => {
            setError("Не удалось прочитать изображение");
        };
        reader.readAsDataURL(file);
    }

    function removeAvatar() {
        setAvatar("");
        setError("");
        if (fileInputRef.current) fileInputRef.current.value = "";
    }

    return (
        <section className="page">
            <h1>Настройки</h1>
            <p>Потом добавим здесь настройки 🙌</p>

            <label>
                Имя пользователя:
                <input
                    type="text"
                    value={userName}
                    onChange={(event) => setUserName(event.target.value)}
                    placeholder="Введите имя"
                />
            </label>
            <p>Текущее имя: {userName || "—"}</p>

            {error && <p className="form-error">{error}</p>}

            <div className="settings-avatar">
                {avatar ? (
                    <img src={avatar} alt="avatar" className="avatar-preview" />
                ) : (
                    <div className="avatar-placeholder">
                        {userName.charAt(0).toUpperCase() || "?"}
                    </div>
                )}

                <div className="avatar-controls">
                    <h3>Фотография профиля</h3>
                    <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        onChange={handleAvatarChange}
                    />
                    <p>Изображение до 1 МБ</p>
                    {avatar && (
                        <button type="button" onClick={removeAvatar}>
                            Удалить фото
                        </button>
                    )}
                </div>
            </div>
        </section>
    );
}

export default Settings;