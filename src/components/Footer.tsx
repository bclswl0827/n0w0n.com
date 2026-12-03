interface FooterProps {
    author: string;
    tos: string;
}

export const Footer = ({ author, tos }: FooterProps) => {
    return (
        <footer className="border-t border-rule pb-8 pt-4 text-muted">
            <span className="text-sm">{`© ${new Date().getFullYear()} ${author}`}</span>
            <br />
            <span className="text-xs">{tos}</span>
        </footer>
    );
};
