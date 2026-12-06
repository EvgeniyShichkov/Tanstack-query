import {Header} from './components/Header/Header'
import {Outlet} from 'react-router'
import {Suspense} from "react";
import css from './App.module.css'

function App() {

    return (
        <div className={css.App}>
            <div className={css.Header}>
                <Header/>
            </div>
            <div className={css.Content}>
                <Suspense fallback={<div>...идет загрузка, подождите</div>}>
                    <Outlet/>
                </Suspense>
            </div>
        </div>
    )
}

export default App
