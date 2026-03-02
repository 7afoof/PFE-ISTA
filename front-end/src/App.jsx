import React, { useEffect, useState } from "react";
import content from "./data/content";
// import { products } from "./data/products";
// import { sellers } from "./data/sellers";
// import { users } from "./data/users";
// import { orders } from "./data/orders";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Marketplace from "./pages/Marketplace";
import Home from "./pages/Home";
import HowItWorks from "./pages/HowItWorks";
import About from "./pages/About";
import BecomeSeller from "./pages/BecomeSeller";
import Dashboard from "./pages/Dashboard";
import Pricing from "./pages/Pricing";
import Login from "./pages/Login";
import ProductItem from "./pages/ProductItem";
import Store from "./pages/Store";
import Footer from "./components/Footer";
import RegisterSeller from "./pages/RegisterSeller";
import Orders from "./pages/Orders";
import { Subscript } from "lucide-react";
import Cookies from "js-cookie";
import OrderInfo from "./pages/OrderInfo";
import DashboardUser from "./pages/DashboardUser";
import OrderDetails from "./pages/OrderDetails";
import AddProducts from "./pages/AddProducts";
import Products from "./pages/Products";
import ModifyProduct from "./pages/ModifyProduct";
import Register from "./pages/Register";

// import Logout from "./pages/Logout";

function App() {
  const [itloading, setItloading] = useState(true);
  const [listProducts, setListProducts] = useState([]);
  const [listSellers, setListSellers] = useState([]);
  const [ListUsers, setListUsers] = useState([]);
  const [listSellersFeedBack, setListSellersFeedBack] = useState([]);
  const [listOrders, setListOrders] = useState([]);
  const [listItemsOrder, setListItemsOrder] = useState([]);

  const [addEmail, setAddEmail] = useState("");
  // const [addOrderItems, setAddOrderItems] = useState({
  //   id: "",
  //   order_id: "",
  //   product_id: "",
  //   quantity: 0,
  //   price: 0,
  //   total: 0,
  // });
  const [addStatus, setAddStatus] = useState("");

  // const [addOrderItem, setAddOrderItem] = useState({
  //   id: "",
  //   order_id: "",
  //   product_id: "",
  //   quantity: 0,
  //   price: 0,
  //   total: 0,
  // });

  // const [lang, setLang] = useState(() => {
  //   return localStorage.getItem("lang") || "en";
  // });

  const [addOrder, setAddOrder] = useState([]);
  const [addOrderItem, setAddOrderItem] = useState(() => {
    const saved = Cookies.get("ordersItems");
    return saved ? JSON.parse(saved) : [];
  });

  const [cartCount, setCartCount] = useState(() => {
    try {
      const saved = Cookies.get("ordersItems");
      return saved ? JSON.parse(saved).length : 0;
    } catch (error) {
      console.log(error);
      return 0;
    }
  });
  console.log(cartCount);

  const [lang, setLang] = useState(() => {
    return localStorage.getItem("lang") || "en";
  });

  const [idUser, setIdUser] = useState(() => {
    return localStorage.getItem("idUser") || "";
  });

  localStorage.setItem("idUser", idUser);

  const [isLogin, setIsLogin] = useState(() => {
    return localStorage.getItem("isLogin") === "true";
  });

  // useEffect(() => {
  //   const timer = setTimeout(async () => {
  //     try {
  //       const [products, orders, feedback, users, sellers, items] =
  //         await Promise.all([
  //           fetch("http://127.0.0.1:8000/api/products").then((r) => r.json()),
  //           fetch("http://127.0.0.1:8000/api/orders").then((r) => r.json()),
  //           fetch("http://127.0.0.1:8000/api/seller_feedback").then((r) =>
  //             r.json()
  //           ),
  //           fetch("http://127.0.0.1:8000/api/user_green_house").then((r) => r.json()),
  //           fetch("http://127.0.0.1:8000/api/sellers").then((r) => r.json()),
  //           fetch("http://127.0.0.1:8000/api/orders_items").then((r) => r.json()),
  //         ]);

  //       setListProducts(products.data);
  //       console.log(products.data)
  //       setListOrders(orders.data);
  //       setListSellersFeedBack(feedback.data);
  //       setListUsers(users.data);
  //       setListSellers(sellers.data);
  //       setListItemsOrder(items.data);

  //       setItloading(false)

  //     } catch (err) {
  //       console.error(err);
  //       setItloading(true);
  //     }
  //   }, 1500);

  //   return () => clearTimeout(timer);
  // }, []);

  const fetchAllData = async () => {
    try {
      setItloading(true);

      const [products, orders, feedback, users, sellers, items] =
        await Promise.all([
          fetch("http://127.0.0.1:8000/api/products").then((r) => r.json()),
          fetch("http://127.0.0.1:8000/api/orders").then((r) => r.json()),
          fetch("http://127.0.0.1:8000/api/seller_feedback").then((r) =>
            r.json(),
          ),
          fetch("http://127.0.0.1:8000/api/user_green_house").then((r) =>
            r.json(),
          ),
          fetch("http://127.0.0.1:8000/api/sellers").then((r) => r.json()),
          fetch("http://127.0.0.1:8000/api/orders_items").then((r) => r.json()),
        ]);

      setListProducts(products.data);
      setListOrders(orders.data);
      setListSellersFeedBack(feedback.data);
      setListUsers(users.data);
      setListSellers(sellers.data);
      setListItemsOrder(items.data);

      setItloading(false);
    } catch (err) {
      console.error(err);
      setItloading(false);
    }
  };

  useEffect(() => {
    setTimeout(() => {
      fetchAllData();
    }, 1300);
  }, []);

  // console.log(listItemsOrder)

  // console.log(listSellersFeedBack)

  // const [isLogin,setIsLogin] = useState(false)

  useEffect(() => {
    localStorage.setItem("lang", lang);
    document.body.dir = lang === "ar" ? "rtl" : "ltr";
  }, [lang]);

  useEffect(() => {
    localStorage.setItem("isLogin", isLogin ? "true" : "false");
    localStorage.setItem("idUser", !isLogin ? "" : idUser);
  }, [isLogin, idUser]);

  useEffect(() => {
    Cookies.set("ordersItems", JSON.stringify(addOrderItem), { expires: 7 });
    setCartCount(() => {
      const countOreders = addOrderItem.reduce((acc, o) => acc + o.quantity, 0);
      return countOreders;
    });
  }, [addOrderItem]);

  const ScrollToTop = () => {
    const { pathname } = useLocation();
    useEffect(() => {
      window.scrollTo(0, 0);
    }, [pathname]);
    return null;
  };

  const [orderCount, setOrderCount] = useState(0);

  useEffect(() => {
    const count = listOrders.filter((o) => o.user_id === Number(idUser)).length;

    setOrderCount(count);
  }, [listOrders, idUser]);
  // useEffect(() => {
  //   localStorage.setItem("isLogin", isLogin === 'true' ? "true" : "false");
  //   // document.body.dir = lang === "ar" ? "rtl" : "ltr";
  // }, [isLogin]);

  const { nav } = content[lang];
  const { hero, features, home } = content[lang];
  const { footer } = content[lang];
  const { howItWorks } = content[lang];
  const { about } = content[lang];
  const { pricing } = content[lang];
  const { incre } = content[lang];
  const { dashboard } = content[lang];
  const { sellerLanding } = content[lang];
  const { marketplace } = content[lang];
  const { store } = content[lang];
  const { addProducts } = content[lang];
  // const incre = content[lang];

  const categories = [...new Set(listProducts.map((item) => item.category))];

  const Categorys = categories.map((cat) => {
    const productsInCat = listProducts.filter((item) => item.category === cat);
    return {
      category: cat,
      numberProducts: productsInCat.length,
      image: productsInCat[0]?.image || "",
    };
  });

  const firstThreeSellers = listSellers.slice(0, 3);
  const firstThreeSellersFeedBack = listSellersFeedBack.slice(0, 3);

  // console.log(firstThreeSellersFeedBack)

  // Cookies.remove('ordersItems')

  if (itloading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-emerald-600"></div>
      </div>
    );
  }

  return (
    <div>
      <BrowserRouter>
        <ScrollToTop />

        <Navbar
          nav={nav}
          setLang={setLang}
          setIsLogin={setIsLogin}
          isLogin={isLogin}
          ListUsers={ListUsers}
          cartCount={cartCount}
          orderCount={orderCount}
        >
          <button
            className="text-xs font-bold uppercase tracking-wider px-2 py-1 border rounded hover:bg-white/20 transition-colors"
            onClick={() => {
              setLang(lang === "en" ? "ar" : "en");
            }}
          >
            {lang}
          </button>
        </Navbar>

        <Routes>
          <Route
            path="/"
            element={
              <Home
                hero={hero}
                features={features}
                home={home}
                Categorys={Categorys}
                firstThreeSellers={firstThreeSellers}
                firstThreeSellersFeedBack={firstThreeSellersFeedBack}
              />
            }
          />

          <Route
            path="/marketplace"
            element={
              <Marketplace
                marketplace={marketplace}
                listProducts={listProducts}
                listSellers={listSellers}
                isLogin={isLogin}
                addOrderItem={addOrderItem}
                setAddOrderItem={setAddOrderItem}
                setCartCount={setCartCount}
              />
            }
          />

          <Route
            path="/store/:seller_id"
            element={
              <Store
                store={store}
                listSellers={listSellers}
                listProducts={listProducts}
                setAddOrderItem={setAddOrderItem}
              />
            }
          />

          <Route
            path="/products_item/:product_id"
            element={
              <ProductItem
                listProducts={listProducts}
                addOrderItem={addOrderItem}
                setAddOrderItem={setAddOrderItem}
                setCartCount={setCartCount}
              />
            }
          />
          <Route
            path="/order"
            element={
              <Orders
                addOrderItem={addOrderItem}
                listProducts={listProducts}
                setAddOrderItem={setAddOrderItem}
                isLogin={isLogin}
              />
            }
          />
          <Route
            path="/checkout"
            element={
              <OrderInfo
                addOrderItem={addOrderItem}
                setAddOrderItem={setAddOrderItem}
                listProducts={listProducts}
                setAddOrder={setAddOrder}
                addOrder={addOrder}
                fetchAllData={fetchAllData}
              />
            }
          />

          <Route
            path="/dashboard_user/:idUser"
            element={
              <DashboardUser
                listOrders={listOrders}
                listItemsOrder={listItemsOrder}
                listProducts={listProducts}
                listSellers={listSellers}
              />
            }
          />

          <Route
            path="/How_it_Works"
            element={<HowItWorks howItWorks={howItWorks} />}
          />

          <Route path="/about" element={<About about={about} />} />

          <Route
            path="/dashboard/:idUser"
            element={
              <Dashboard
                listSellers={listSellers}
                ListUsers={ListUsers}
                listProducts={listProducts}
                listOrders={listOrders}
                dashboard={dashboard}
              />
            }
          />
          <Route
            path="/products"
            element={
              <Products
                listProducts={listProducts}
                fetchAllData={fetchAllData}
              />
            }
          />

          <Route
            path="add_products/:id_seller"
            element={
              <AddProducts
                listSellers={listSellers}
                fetchAllData={fetchAllData}
                addProducts={addProducts}
              />
            }
          />

          <Route
            path="/modify/:product_id"
            element={
              <ModifyProduct
                listProducts={listProducts}
                fetchAllData={fetchAllData}
              />
            }
          />

          <Route
            path="/order_details/:idOrder"
            element={
              <OrderDetails
                listOrders={listOrders}
                listProducts={listProducts}
              />
            }
          />

          <Route
            path="/pricing"
            element={<Pricing pricing={pricing} setAddStatus={setAddStatus} />}
          />

          {/* <Route
            path="/login"
            element={
              <Login
                setIsLogin={setIsLogin}
                incre={incre}
                ListUsers={ListUsers}
                setIdUser={setIdUser}
              />
            }
          /> */}
          <Route
            path="/login"
            element={
              <Login
                setIsLogin={setIsLogin}
                setIdUser={setIdUser}
                incre={incre}
              />
            }
          />

          {/* <Route path="/logout" element={<Logout setIsLogin={setIsLogin}/>}/> */}
          <Route
            path="/become_a_seller"
            element={
              <BecomeSeller
                sellerLanding={sellerLanding}
                isLogin={isLogin}
                setAddEmail={setAddEmail}
                ListUsers={ListUsers}
              />
            }
          />

          <Route
            path="/register_seller"
            element={
              <RegisterSeller
                // setListSellers={setListSellers}
                // setListUsers={setListUsers}
                addEmail={addEmail}
                addStatus={addStatus}
                pricing={pricing}
                fetchAllData={fetchAllData}
                setIsLogin={setIsLogin}
                setIdUser={setIdUser}
              />
            }
          />
          <Route
            path="/register"
            element={
              <Register
                setIsLogin={setIsLogin}
                setIdUser={setIdUser}
                fetchAllData={fetchAllData}
                incre={incre}
              />
            }
          />
        </Routes>
        <Footer footer={footer} />
      </BrowserRouter>
    </div>
  );
}

export default App;
