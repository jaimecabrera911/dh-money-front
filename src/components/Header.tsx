import Image from "next/image";
import Link from "next/link";

interface HeaderProps {
  isAuthenticated?: boolean;
  userName?: string;
  homeHref: string;
}

export default function Header({
  isAuthenticated = false,
  userName = "",
  homeHref,
}: HeaderProps) {
  // Función para obtener las iniciales del nombre
  const getInitials = (name: string) => {
    if (!name) return "U";
    const names = name.trim().split(" ");
    if (names.length === 1) {
      return names[0].charAt(0).toUpperCase();
    }
    return (
      names[0].charAt(0) + names[names.length - 1].charAt(0)
    ).toUpperCase();
  };

  return (
    <header
      className="fixed top-0 left-0 w-full bg-[#201f22] px-5 py-3 flex items-center h-16 z-50"
      style={{ height: "64px", padding: "12px 20px" }}
    >
      <Link href={homeHref} className="flex-shrink-0">
        <Image
          src="/logo-new.svg"
          alt="Digital Money House Logo"
          width={86}
          height={33}
          className="flex-shrink-0 cursor-pointer"
        />
      </Link>

      <div className="flex items-center ml-auto" style={{ gap: "20px" }}>
        {isAuthenticated ? (
          // Usuario autenticado - mostrar avatar y nombre
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-lg bg-[#c1fd35] flex items-center justify-center text-black font-bold"
              style={{
                width: "40px",
                height: "40px",
                backgroundColor: "#c1fd35",
                borderRadius: "8px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "16px",
                fontWeight: "700",
                color: "#000000",
                fontFamily:
                  '"Open Sans", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", SimHei, Arial, Helvetica, sans-serif',
              }}
            >
              {getInitials(userName)}
            </div>
            <span
              className="text-white font-normal"
              style={{
                fontSize: "16px",
                fontWeight: "400",
                color: "white",
              }}
            >
              Hola, {userName || "Usuario"}
            </span>
          </div>
        ) : (
          // Usuario no autenticado - mostrar botones
          <>
            <Link
              href="/login"
              className="inline-flex items-center justify-center border border-[#c1fd35] bg-[#201f22] text-[#c1fd35] rounded font-bold transition-colors"
              style={{
                borderRadius: "5px",
                boxShadow: "0px 4px 4px 0px rgba(0, 0, 0, 0.1)",
                padding: "10px 19px",
                height: "40px",
                fontSize: "14px",
                fontWeight: "700",
                lineHeight: "19px",
                fontFamily:
                  '"Open Sans", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", SimHei, Arial, Helvetica, sans-serif',
              }}
            >
              Ingresar
            </Link>
            <Link
              href="/register"
              className="inline-flex items-center justify-center bg-[#c1fd35] text-black rounded font-bold transition-colors"
              style={{
                borderRadius: "5px",
                boxShadow: "0px 4px 4px 0px rgba(0, 0, 0, 0.1)",
                padding: "10px 20px",
                height: "40px",
                fontSize: "14px",
                fontWeight: "700",
                lineHeight: "19px",
                fontFamily:
                  '"Open Sans", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", SimHei, Arial, Helvetica, sans-serif',
              }}
            >
              Crear cuenta
            </Link>
          </>
        )}
      </div>
    </header>
  );
}
