export const Footer = () => (
    <footer className="bg-black text-white mt-20 py-12">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-10">

            <div>
                <h3 className="text-xl font-bold mb-3">Exclusive</h3>
                <p>Get 10% off your first order</p>
                <input
                    type="email"
                    placeholder="Enter your email"
                    className="mt-4 p-2 rounded text-black w-full"
                />
            </div>

            <div>
                <h3 className="font-bold mb-4">Support</h3>
                <p>11 Bijoy sarani, Dhaka</p>
                <p>exclusive@gmail.com</p>
                <p>+88015-88888-9999</p>
            </div>

            <div>
                <h3 className="font-bold mb-4">Account</h3>
                <p>My Account</p>
                <p>Login / Register</p>
                <p>Cart</p>
                <p>Wishlist</p>
            </div>

            <div>
                <h3 className="font-bold mb-4">Quick Link</h3>
                <p>Privacy Policy</p>
                <p>Terms Of Use</p>
                <p>FAQ</p>
                <p>Contact</p>
            </div>
             
               <div>
                <h3 className="font-bold mb-4">Download App</h3>
                <p>Save $3 with App New User Only</p>
                
            </div>
        </div>
    </footer>
);
export default Footer