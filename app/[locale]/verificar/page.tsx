import { getDict } from "@/lib/i18n";
import PageHeader from "@/components/PageHeader";
import LoginForm from "@/components/LoginForm";

export default function VerifyPage({ params }: { params: { locale: string } }) {
  const dict = getDict(params.locale);
  return (
    <>
      <PageHeader
        locale={params.locale}
        breadcrumbHome={dict.common.breadcrumb}
        title="Verificar estado de mi proceso"
        description="Acceso para personas con un proceso registrado. Tu usuario, contraseña y código fueron asignados por la administración."
        current="Verificar estado"
      />
      <div className="container-base py-10">
        <LoginForm locale={params.locale} />
      </div>
    </>
  );
}
