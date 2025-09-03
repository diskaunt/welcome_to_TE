import { Fragment, memo } from 'react';

const MainComponent = () => {
	// useCallback для того чтобы функция не создавалась заново при каждом рендере, также стоит отметить что в useCallback нужно передлать пустой массив зависимостей для того чтобы функция не создавалась заново при каждом рендере
    const makeLog = useCallback(() => console.log("hi from MainComponent"), []);  // function to make logs from MainComponent

    return (
        <Fragment>
            <ChildComponent makeLog={makeLog} />
        </Fragment>
    );
};

// memoized component
const ChildComponent = memo(({ makeLog }) => (
    <button onClick={makeLog}>say Hi from ChildComponent</button>
));
