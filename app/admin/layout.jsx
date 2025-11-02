import AdminLayout from "@/components/admin/AdminLayout";

export const metadata = {
    title: "Unica Cart - Admin",
    description: "Unica Cart - Admin",
};

export default function RootAdminLayout({ children }) {

    return (
        <>
            <AdminLayout>
                {children}
            </AdminLayout>
        </>
    );
}
