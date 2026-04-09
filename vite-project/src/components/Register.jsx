import AuthForm from './AuthForm'

function Register({ onRegister, loading, errorMessage }) {
  return (
    <AuthForm
      title="NEW USER REGISTRATION"
      description="Create secure access profile with email and password."
      submitLabel={loading ? 'REGISTERING...' : 'REGISTER'}
      onSubmit={onRegister}
      loading={loading}
      errorMessage={errorMessage}
      passwordAutoComplete="new-password"
    />
  )
}

export default Register
