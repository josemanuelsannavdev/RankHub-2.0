import PropTypes from 'prop-types';

const LoginRegisterCard = ({ children, optionalTitle, onGoogleLogin }) => {
  return (
    <div className="bg-slate-950 theme-light:bg-surface-container-high/60 backdrop-blur-xl border border-on-surface/5 p-8 rounded-3xl shadow-2xl">
      
      {/* Formulario */}
      {children}
      

      {/* Social Login */}
      <div className="mt-8 pt-8 border-t border-on-surface/5">
        <p className="text-center text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-4">
          {optionalTitle}
        </p>

        <div className="grid grid-cols-1 gap-4">
          
          {/* Google */}
          <button
            type="button"
            className="flex items-center justify-center space-x-2 bg-on-surface/5 hover:bg-on-surface/10 border border-on-surface/10 py-3 rounded-xl transition-colors"
            onClick={onGoogleLogin}
          >
            <img
              src={import.meta.env.VITE_GOOGLE_LOGIN_ICON_URL}
              alt="google icon"
              className="w-4 h-4 grayscale contrast-200"
            />
            <span className="text-[10px] font-bold uppercase">Google</span>
          </button>

          

        </div>
      </div>
    </div>
  );
};

LoginRegisterCard.propTypes = {
  children: PropTypes.node.isRequired,
  optionalTitle: PropTypes.string,
  onGoogleLogin: PropTypes.func,
};

export default LoginRegisterCard;