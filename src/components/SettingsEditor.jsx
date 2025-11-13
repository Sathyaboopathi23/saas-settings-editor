import React, { useState } from 'react'

const SettingsEditor = () => {
    const [settingData, setSettingData]=useState({
        username:"",
        notificationFrequency:"daily",
        isTwoFactorEnabled:false,
        themePreference:"light",
    })

    const [isSaved, setIsSaved]=useState(false);

    const handleChange=(e)=>{
        const {name,value,type,checked}=e.target;
        
        setSettingData((prev)=>({
            ...prev,[name]:type==="checkbox"?checked:value,
        }))
    }

    const handleSubmit=(e)=>{
        e.preventDefault();
        console.log("Updated Settings:", settingData);

        setIsSaved(true);
        setTimeout(()=>setIsSaved(false),2000)

    }

  return (
    <div style={{padding:"50px"}}>
        <h1>SAAS Application Settings</h1>
        <form onSubmit={handleSubmit}>
            <label>Username:</label>
            <input type="text" name="username" value={settingData.username} onChange={handleChange} /> <br /><br />
            <label>Notification Frequency:</label>
            <select name="notificationFrequency" value={settingData.notificationFrequency} onChange={handleChange}>
                <option value="daily">Daily</option>
                <option value="weekly">Weekly</option>
                <option value="never">Never</option>
            </select> <br /><br />
            <label htmlFor="">
                <input type="checkbox" name="isTwoFactorEnabled" checked={settingData.isTwoFactorEnabled} onChange={handleChange}/>Enable Two-factor Authentication
            </label> <br /><br />
            <p>Theme Preference:</p>
            <label>
                <input type="radio" name='themePreference' value="light" checked={settingData.themePreference==="light"} onChange={handleChange}/> Light
            </label>
            <label>
                <input type="radio" name='themePreference' value="dark" checked={settingData.themePreference==="dark"} onChange={handleChange}/>Dark
            </label>
            <button type='submit'>Save</button>
            {isSaved && <p style={{color:"green"}}>Settings saved successfully!</p>}
        </form>
    </div>
  )
}

export default SettingsEditor