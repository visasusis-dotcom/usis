import { getDict } from "@/lib/i18n";
import PageHeader from "@/components/PageHeader";
import ProfileClient from "@/components/ProfileClient";

export default function ProfilePage({
  params,
}: {
  params: { locale: string };
}) {
  const dict = getDict(params.locale);
  return (
    <>
      <PageHeader
        locale={params.locale}
        breadcrumbHome={dict.common.breadcrumb}
        title="Estado de mi proceso"
        description="Información personal y avance de tu caso registrado."
        current="Mi perfil"
      />
      <div className="container-base py-10">
        <ProfileClient locale={params.locale} />
      </div>
    </>
  );
}
