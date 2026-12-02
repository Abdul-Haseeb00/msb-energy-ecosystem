import { createBrowserRouter } from 'react-router-dom';
import AdminLayout from '../Components/Layouts/AdminLayout';
import Dashboard from '../Components/Pages/Dashboard';
import OrderDetails from '../Components/Pages/OrderDetails';
import ProductList from '../Components/Pages/Product';
import AddProduct from '../Components/Pages/AddProduct';
import CustomerList from '../Components/Pages/CustomerList';
import OrderList from '../Components/Pages/OrderList';
import CustomerDetails from '../Components/Pages/customerDetails';
import AdminSubscriptions from '../Components/Pages/Subscription';
const router = createBrowserRouter([
    {
        path: '/',
        element: <AdminLayout />,
        children: [
            { index: true, element: <Dashboard /> },
            { path: 'admin/orders/:id', element: <OrderDetails /> },
            { path: 'products', element: <ProductList /> },
            { path: 'add-product', element: <AddProduct /> },
            { path: 'customer', element: <CustomerList /> },
            { path: 'orders', element: <OrderList /> },
            { path: 'admin/customers/:id', element: <CustomerDetails /> },
            { path: 'subscription', element: <AdminSubscriptions /> },
        ],
    },
]);

export default router;