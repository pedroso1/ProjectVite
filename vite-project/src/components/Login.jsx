import AuthForm from './AuthForm'

function Login({ onLogin, loading, errorMessage }) {
  return (
    <AuthForm
      title="ACCESS GRANTED"
      description="Enter authorized credentials for system entry."
      submitLabel={loading ? 'VERIFYING...' : 'AUTHENTICATE'}
      onSubmit={onLogin}
      loading={loading}
      errorMessage={errorMessage}
    />
  )
}

export default Login
