import StoreLayout from "@/components/store/StoreLayout";

export const metadata = {
    title: "Unica Cart - Store Dashboard",
    description: "Unica Cart - Store Dashboard",
};

export default function RootAdminLayout({ children }) {

    return (
        <>
            <StoreLayout>
                {children}
            </StoreLayout>
        </>
    );
}
