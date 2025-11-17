import {useState} from 'react'
const Dashboard = () => {
    const [appMode,setAppMode] = useState('lightmode')

    function lightModeToggle(){
        setAppMode('lightmode')
    }

    function darkModeToggle(){
        setAppMode('darkmode')
    }

    if(appMode == 'lightmode'){
        return (
            <div className="row bg-light">
                <h1>Dashboard</h1>
                <button className='btn btn-dark' onClick={darkModeToggle}>Darkmmode Toggle</button>

            </div>
        )
    }else {
       return (
            <div className="row bg-dark">
                <h1>Dashboard</h1>
                <button className='btn btn-light' onClick={lightModeToggle}>Lightmode Toggle</button>
            </div>
        )
    }
}

export default Dashboard