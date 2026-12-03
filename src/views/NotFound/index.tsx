import { Error } from '../../components/Error';

const NotFound = () => {
    return (
        <div className="p-8">
            <Error
                code={404}
                heading={'Page Not Found'}
                content={'The page you are looking for does not exist.'}
                action={{
                    onClick: () => window.history.back(),
                    label: 'Go back'
                }}
            />
        </div>
    );
};

export default NotFound;
