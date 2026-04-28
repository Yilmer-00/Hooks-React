import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();

  const onSubmit = (data) => {
    console.log(data);
    localStorage.setItem("usuario", JSON.stringify(data));
    reset();
    navigate("/");
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <h2>Login</h2>

      <input
        placeholder="Nombre"
        {...register("nombre", { required: true })}
      />
      {errors.nombre && <p>Nombre obligatorio</p>}

      <input
        placeholder="Correo"
        {...register("correo", { required: true })}
      />
      {errors.correo && <p>Correo obligatorio</p>}

      <input
        type="password"
        placeholder="Contraseña"
        {...register("password", { required: true, minLength: 6 })}
      />
      {errors.password && <p>Mínimo 6 caracteres</p>}

      <button type="submit">Enviar</button>
    </form>
  );
}

export default Login;