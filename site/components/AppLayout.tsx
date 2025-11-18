import { AppShell, Burger, Group, UnstyledButton } from "@mantine/core";
import { Header } from "./Header/Header";
import { useDisclosure } from "@mantine/hooks";
import classes from '@/styles/component/AppLayout.module.css'
import { Footer } from "./Footer";


interface AppLayoutProps {
    children: React.ReactNode
    footer?: boolean
}
export default function AppLayout(props: AppLayoutProps) {
    const [opened, { toggle }] = useDisclosure()
    return (
        <AppShell
            header={{ height: 60 }}
            navbar={{ width: 300, breakpoint: 'sm', collapsed: { desktop: true, mobile: !opened } }}
            padding="md"
        >
            <AppShell.Header>
                <Group h="100%" px="md">
                    <Header burgerOpened={opened} burgerToggle={toggle} />
                </Group>
            </AppShell.Header>
            <AppShell.Navbar py="md" px={4}>
                <UnstyledButton className={classes.control}>Home</UnstyledButton>
                <UnstyledButton className={classes.control}>Blog</UnstyledButton>
                <UnstyledButton className={classes.control}>Contacts</UnstyledButton>
                <UnstyledButton className={classes.control}>Support</UnstyledButton>
            </AppShell.Navbar>
            <AppShell.Main>
                {props.children}
            </AppShell.Main>
            {props.footer ? <></> : <AppShell.Footer w='100%' className={classes.footer}>
                <Footer />
            </AppShell.Footer>}
        </AppShell>
    );
}