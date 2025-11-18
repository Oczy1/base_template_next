
import AppLayout from "@/components/AppLayout"
import { Container, em, Grid, Stack, Text, Title } from "@mantine/core"
import { useMediaQuery } from "@mantine/hooks"

export default function PolicyPage() {
    const isMobile = useMediaQuery(`(max-width: ${em(720)})`)
    const textDocsColor = '#252525'
    return (
        <AppLayout >
            <Container py={isMobile ? 32 : 74} size='xl'>
                <Grid columns={12}>
                    <Grid.Col span={{ base: 12, md: 7 }}>
                        <Stack w='100%' align='flex-start' gap={12}>
                            <Title mb={24} fw={500} fz={18}
                                c={textDocsColor}>
                                Политика обработки персональных данных
                            </Title>
                        </Stack>
                    </Grid.Col>
                </Grid>
            </Container>
        </AppLayout>
    )
}