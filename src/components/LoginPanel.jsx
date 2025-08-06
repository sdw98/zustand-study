import useUserStore from "../store/userStore";

const LoginPanel = () => {
  const { username, isLoggedIn, login, logout } = useUserStore();

  return (
    <div>
      {isLoggedIn ? (
        <>
          <p>환영합니다, {username}님!</p>
          <button onClick={logout}>로그아웃</button>
        </>
      ) : (
        <>
          <button onClick={() => login("h662")}>로그인</button>
        </>
      )}
    </div>
  );
};

export default LoginPanel;
