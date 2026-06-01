package com.movie.rental.config;

import com.movie.rental.model.Movie;
import com.movie.rental.model.TvSeries;
import com.movie.rental.model.Role;
import com.movie.rental.model.User;
import com.movie.rental.repository.MovieRepository;
import com.movie.rental.repository.TvSeriesRepository;
import com.movie.rental.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.util.Arrays;

@Component
public class DataInitializer implements CommandLineRunner {

    private final UserRepository userRepository;
    private final MovieRepository movieRepository;
    private final TvSeriesRepository tvSeriesRepository;
    private final PasswordEncoder passwordEncoder;

    public DataInitializer(UserRepository userRepository, MovieRepository movieRepository, TvSeriesRepository tvSeriesRepository, PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.movieRepository = movieRepository;
        this.tvSeriesRepository = tvSeriesRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public void run(String... args) throws Exception {
        if (userRepository.count() == 0) {
            User admin = new User();
            admin.setName("Admin User");
            admin.setEmail("admin@test.com");
            admin.setPassword(passwordEncoder.encode("admin123"));
            admin.setRole(Role.ADMIN);
            userRepository.save(admin);

            User customer = new User();
            customer.setName("Customer User");
            customer.setEmail("customer@test.com");
            customer.setPassword(passwordEncoder.encode("customer123"));
            customer.setRole(Role.CUSTOMER);
            userRepository.save(customer);
        }

        if (movieRepository.count() == 0) {
            Movie m1 = new Movie();
            m1.setTitle("The Batman"); m1.setGenre("Action"); m1.setReleaseYear(2022); m1.setAvailable(true);
            m1.setImageUrl("https://image.tmdb.org/t/p/w500/74xTEgt7R36Fpooo50r9T25onhq.jpg");
            m1.setBackgroundUrl("https://image.tmdb.org/t/p/original/b0PlSNiRoTwvd1aeIta1DcwLh8K.jpg");
            m1.setDescription("When the Riddler, a sadistic serial killer, begins murdering key political figures in Gotham, Batman is forced to investigate the city's hidden corruption.");
            m1.setPrice(14.99); m1.setRentalPrice(4.99);

            Movie m2 = new Movie();
            m2.setTitle("Spider-Man: No Way Home"); m2.setGenre("Action"); m2.setReleaseYear(2021); m2.setAvailable(true);
            m2.setImageUrl("https://image.tmdb.org/t/p/w500/1g0dhYtq4irTY1R80vEM4u091vB.jpg");
            m2.setBackgroundUrl("https://image.tmdb.org/t/p/original/1Rr5SrvHxUTg1e5Qv6GgGqI4d3K.jpg");
            m2.setDescription("With Spider-Man's identity now revealed, Peter asks Doctor Strange for help. When a spell goes wrong, dangerous foes from other worlds start to appear.");
            m2.setPrice(12.99); m2.setRentalPrice(3.99);

            Movie m3 = new Movie();
            m3.setTitle("Stranger Things"); m3.setGenre("Sci-Fi"); m3.setReleaseYear(2016); m3.setAvailable(true);
            m3.setImageUrl("https://image.tmdb.org/t/p/w500/49WJfeN0moxb9IPfGn8mG109N30.jpg");
            m3.setBackgroundUrl("https://image.tmdb.org/t/p/original/56v2KjBlU4XaM92Gj491A25b1k.jpg");
            m3.setDescription("When a young boy vanishes, a small town uncovers a mystery involving secret experiments, terrifying supernatural forces and one strange little girl.");
            m3.setPrice(19.99); m3.setRentalPrice(5.99);

            Movie m4 = new Movie();
            m4.setTitle("Inception"); m4.setGenre("Sci-Fi"); m4.setReleaseYear(2010); m4.setAvailable(true);
            m4.setImageUrl("https://image.tmdb.org/t/p/w500/9gk7adHYeDvHkCSEqAvQNTW40tD.jpg");
            m4.setBackgroundUrl("https://image.tmdb.org/t/p/original/s3TBrRGB1invgURBmJj11XHfeO.jpg");
            m4.setDescription("A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.");
            m4.setPrice(9.99); m4.setRentalPrice(2.99);

            Movie m5 = new Movie();
            m5.setTitle("John Wick"); m5.setGenre("Action"); m5.setReleaseYear(2014); m5.setAvailable(true);
            m5.setImageUrl("https://image.tmdb.org/t/p/w500/zEqyD0SBt6HL7js1IG0O2AihE9D.jpg");
            m5.setBackgroundUrl("https://image.tmdb.org/t/p/original/mMAcW4p22H3s78v1KkK8v1gW0A9.jpg");
            m5.setDescription("An ex-hit-man comes out of retirement to track down the gangsters that killed his dog and took everything from him.");
            m5.setPrice(9.99); m5.setRentalPrice(2.99);

            Movie m6 = new Movie();
            m6.setTitle("Interstellar"); m6.setGenre("Sci-Fi"); m6.setReleaseYear(2014); m6.setAvailable(true);
            m6.setImageUrl("https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg");
            m6.setBackgroundUrl("https://image.tmdb.org/t/p/original/rAiYTfKGqDCRIIqo664sY9XZIvQ.jpg");
            m6.setDescription("A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.");
            m6.setPrice(11.99); m6.setRentalPrice(3.99);

            Movie m7 = new Movie();
            m7.setTitle("The Dark Knight"); m7.setGenre("Action"); m7.setReleaseYear(2008); m7.setAvailable(true);
            m7.setImageUrl("https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg");
            m7.setBackgroundUrl("https://image.tmdb.org/t/p/original/nMKdUUepR0i5zn0y1T4CsSB5chy.jpg");
            m7.setDescription("When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.");
            m7.setPrice(14.99); m7.setRentalPrice(4.99);

            Movie m8 = new Movie();
            m8.setTitle("The Matrix"); m8.setGenre("Sci-Fi"); m8.setReleaseYear(1999); m8.setAvailable(true);
            m8.setImageUrl("https://image.tmdb.org/t/p/w500/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg");
            m8.setBackgroundUrl("https://image.tmdb.org/t/p/original/lMnoYqPIAVL0YaLP5YjRy7iwaYv.jpg");
            m8.setDescription("A computer hacker learns from mysterious rebels about the true nature of his reality and his role in the war against its controllers.");
            m8.setPrice(9.99); m8.setRentalPrice(2.99);

            Movie m9 = new Movie();
            m9.setTitle("Avengers: Endgame"); m9.setGenre("Action"); m9.setReleaseYear(2019); m9.setAvailable(true);
            m9.setImageUrl("https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg");
            m9.setBackgroundUrl("https://image.tmdb.org/t/p/original/7RyHsO4yDXtBv1zUU3mTpHeQ0d5.jpg");
            m9.setDescription("After the devastating events of Infinity War, the universe is in ruins. With the help of remaining allies, the Avengers assemble once more in order to reverse Thanos' actions and restore balance to the universe.");
            m9.setPrice(19.99); m9.setRentalPrice(5.99);

            Movie m10 = new Movie();
            m10.setTitle("Joker"); m10.setGenre("Drama"); m10.setReleaseYear(2019); m10.setAvailable(true);
            m10.setImageUrl("https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg");
            m10.setBackgroundUrl("https://image.tmdb.org/t/p/original/n6bUvigpRFqSwmIyHQCG509VxtC.jpg");
            m10.setDescription("In Gotham City, mentally troubled comedian Arthur Fleck is disregarded and mistreated by society. He then embarks on a downward spiral of revolution and bloody crime.");
            m10.setPrice(12.99); m10.setRentalPrice(3.99);

            movieRepository.saveAll(Arrays.asList(m1, m2, m3, m4, m5, m6, m7, m8, m9, m10));
        }

        // Add 5 more movies if they don't exist yet
        if (movieRepository.findAll().stream().noneMatch(m -> m.getTitle().equals("Dune"))) {
            Movie m11 = new Movie();
            m11.setTitle("Dune"); m11.setGenre("Sci-Fi"); m11.setReleaseYear(2021); m11.setAvailable(true);
            m11.setImageUrl("https://image.tmdb.org/t/p/w500/d5NXSklXo0qyIYkgV94XAgMIckC.jpg");
            m11.setBackgroundUrl("https://image.tmdb.org/t/p/original/jYEW5xZkZk2WTrdbMGAPFuBqbDc.jpg");
            m11.setDescription("Paul Atreides, a brilliant and gifted young man born into a great destiny beyond his understanding, must travel to the most dangerous planet in the universe to ensure the future of his family and his people.");
            m11.setPrice(14.99); m11.setRentalPrice(4.99);

            Movie m12 = new Movie();
            m12.setTitle("Oppenheimer"); m12.setGenre("Drama"); m12.setReleaseYear(2023); m12.setAvailable(true);
            m12.setImageUrl("https://image.tmdb.org/t/p/w500/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg");
            m12.setBackgroundUrl("https://image.tmdb.org/t/p/original/nb3xI8XI3w4pMVZ38VijbsyBqP4.jpg");
            m12.setDescription("The story of American scientist J. Robert Oppenheimer and his role in the development of the atomic bomb during World War II.");
            m12.setPrice(16.99); m12.setRentalPrice(5.99);

            Movie m13 = new Movie();
            m13.setTitle("Guardians of the Galaxy"); m13.setGenre("Action"); m13.setReleaseYear(2014); m13.setAvailable(true);
            m13.setImageUrl("https://image.tmdb.org/t/p/w500/r7vmZjiyZw9rpJMQJp0Oz7VnveN.jpg");
            m13.setBackgroundUrl("https://image.tmdb.org/t/p/original/4yrOyO3N55XazDkjiKoaTO5JsW7.jpg");
            m13.setDescription("A group of intergalactic criminals must pull together to stop a fanatical warrior with plans to purge the universe.");
            m13.setPrice(11.99); m13.setRentalPrice(3.99);

            Movie m14 = new Movie();
            m14.setTitle("The Shawshank Redemption"); m14.setGenre("Drama"); m14.setReleaseYear(1994); m14.setAvailable(true);
            m14.setImageUrl("https://image.tmdb.org/t/p/w500/9cjIGRfFbITwPDKM0vylYgaERLq.jpg");
            m14.setBackgroundUrl("https://image.tmdb.org/t/p/original/kXfqcdQKsToO0OUXHcrrNCHDBzO.jpg");
            m14.setDescription("Over the course of several years, two convicts form a friendship, seeking consolation and eventual redemption through basic compassion.");
            m14.setPrice(9.99); m14.setRentalPrice(2.99);

            Movie m15 = new Movie();
            m15.setTitle("The Lion King"); m15.setGenre("Animation"); m15.setReleaseYear(1994); m15.setAvailable(true);
            m15.setImageUrl("https://image.tmdb.org/t/p/w500/sKCr78MXSLixwmZ8DyJLrpMsd15.jpg");
            m15.setBackgroundUrl("https://image.tmdb.org/t/p/original/wXsQvli6tWqja8aai7YkbgWbw08.jpg");
            m15.setDescription("Lion prince Simba and his father are targeted by his bitter uncle, who wants to ascend the throne himself. After his father's tragic death, Simba must grow up and reclaim his rightful place as king.");
            m15.setPrice(12.99); m15.setRentalPrice(3.99);

            movieRepository.saveAll(Arrays.asList(m11, m12, m13, m14, m15));
        }

        // Seed TV Series
        if (tvSeriesRepository.count() == 0) {
            TvSeries s1 = new TvSeries();
            s1.setTitle("Breaking Bad"); s1.setGenre("Drama"); s1.setReleaseYear(2008); s1.setSeasons(5); s1.setAvailable(true);
            s1.setImageUrl("https://image.tmdb.org/t/p/w500/ggFHVNu6YYI5L9pCfOacjizRGt.jpg");
            s1.setBackgroundUrl("https://image.tmdb.org/t/p/original/tsRy63Mu5cu8etL1X7ZLyf7UP1M.jpg");
            s1.setDescription("A high school chemistry teacher diagnosed with inoperable lung cancer turns to manufacturing and selling methamphetamine in order to secure his family's future.");
            s1.setPrice(29.99); s1.setRentalPrice(7.99);

            TvSeries s2 = new TvSeries();
            s2.setTitle("Game of Thrones"); s2.setGenre("Fantasy"); s2.setReleaseYear(2011); s2.setSeasons(8); s2.setAvailable(true);
            s2.setImageUrl("https://image.tmdb.org/t/p/w500/1XS1oqL89opfnbLl8WnZY1O1uJx.jpg");
            s2.setBackgroundUrl("https://image.tmdb.org/t/p/original/suopoADq0k8YZr4dQXcU6pToj6s.jpg");
            s2.setDescription("Nine noble families fight for control over the lands of Westeros, while an ancient enemy returns after being dormant for millennia.");
            s2.setPrice(39.99); s2.setRentalPrice(9.99);

            TvSeries s3 = new TvSeries();
            s3.setTitle("The Witcher"); s3.setGenre("Fantasy"); s3.setReleaseYear(2019); s3.setSeasons(3); s3.setAvailable(true);
            s3.setImageUrl("https://image.tmdb.org/t/p/w500/7vjaCdMw15FEbXyLQTVa04URsPm.jpg");
            s3.setBackgroundUrl("https://image.tmdb.org/t/p/original/jBJWaqoSCiARWtfV0GlqHrcdiJq.jpg");
            s3.setDescription("Geralt of Rivia, a solitary monster hunter, struggles to find his place in a world where people often prove more wicked than beasts.");
            s3.setPrice(24.99); s3.setRentalPrice(6.99);

            TvSeries s4 = new TvSeries();
            s4.setTitle("Wednesday"); s4.setGenre("Comedy"); s4.setReleaseYear(2022); s4.setSeasons(1); s4.setAvailable(true);
            s4.setImageUrl("https://image.tmdb.org/t/p/w500/9PFonBhy4cQy7Jz20NpMygczOkv.jpg");
            s4.setBackgroundUrl("https://image.tmdb.org/t/p/original/iHSwvRVsNBCngJrgPCezXfjczEK.jpg");
            s4.setDescription("Wednesday Addams is sent to Nevermore Academy, a bizarre boarding school where she attempts to master her psychic powers, stop a monstrous killing spree, and solve the mystery that embroiled her parents 25 years ago.");
            s4.setPrice(19.99); s4.setRentalPrice(5.99);

            TvSeries s5 = new TvSeries();
            s5.setTitle("The Mandalorian"); s5.setGenre("Sci-Fi"); s5.setReleaseYear(2019); s5.setSeasons(3); s5.setAvailable(true);
            s5.setImageUrl("https://image.tmdb.org/t/p/w500/eU1i6eHXlzMOlEq0ku1Brt7VIQQ.jpg");
            s5.setBackgroundUrl("https://image.tmdb.org/t/p/original/9ijMGlJKqcslswWUzTEwScm82Gs.jpg");
            s5.setDescription("After the fall of the Galactic Empire, a lone bounty hunter roams the outer reaches of the galaxy, far from the authority of the New Republic.");
            s5.setPrice(24.99); s5.setRentalPrice(6.99);

            TvSeries s6 = new TvSeries();
            s6.setTitle("The Last of Us"); s6.setGenre("Drama"); s6.setReleaseYear(2023); s6.setSeasons(2); s6.setAvailable(true);
            s6.setImageUrl("https://image.tmdb.org/t/p/w500/uKvVjHNqB5VmOrdxqAt2F7J78ED.jpg");
            s6.setBackgroundUrl("https://image.tmdb.org/t/p/original/uDgy6hyPd82kOHh6I95FLtLnj6p.jpg");
            s6.setDescription("Joel and Ellie, a pair connected through the harshness of the world they live in, must survive in a post-apocalyptic world overrun by infected creatures and hostile survivors.");
            s6.setPrice(24.99); s6.setRentalPrice(6.99);

            TvSeries s7 = new TvSeries();
            s7.setTitle("Peaky Blinders"); s7.setGenre("Drama"); s7.setReleaseYear(2013); s7.setSeasons(6); s7.setAvailable(true);
            s7.setImageUrl("https://image.tmdb.org/t/p/w500/vUUqzWa2LnHIVqkaKVlVGkVcZIW.jpg");
            s7.setBackgroundUrl("https://image.tmdb.org/t/p/original/wiE9doxiLwq3WCGamDIOb2PqBqc.jpg");
            s7.setDescription("A gangster family epic set in 1900s England, centering on a gang who sew razor blades in the peaks of their caps, and their fierce boss Tommy Shelby.");
            s7.setPrice(29.99); s7.setRentalPrice(7.99);

            TvSeries s8 = new TvSeries();
            s8.setTitle("Money Heist"); s8.setGenre("Thriller"); s8.setReleaseYear(2017); s8.setSeasons(5); s8.setAvailable(true);
            s8.setImageUrl("https://image.tmdb.org/t/p/w500/reEMJA1uzscCbkpeRJeTT2bjqUp.jpg");
            s8.setBackgroundUrl("https://image.tmdb.org/t/p/original/xGexTKCJDkl12dTW4YCBDXWb1AD.jpg");
            s8.setDescription("An unusual group of robbers attempt to carry out the most perfect robbery in Spanish history — stealing 2.4 billion euros from the Royal Mint of Spain.");
            s8.setPrice(24.99); s8.setRentalPrice(6.99);

            TvSeries s9 = new TvSeries();
            s9.setTitle("Squid Game"); s9.setGenre("Thriller"); s9.setReleaseYear(2021); s9.setSeasons(2); s9.setAvailable(true);
            s9.setImageUrl("https://image.tmdb.org/t/p/w500/dDlEmu3EZ0Pgg93K2SVNLCjCSvE.jpg");
            s9.setBackgroundUrl("https://image.tmdb.org/t/p/original/qw3J9cNeLioOLoR68WX7z79aCdK.jpg");
            s9.setDescription("Hundreds of cash-strapped players accept a strange invitation to compete in children's games. Inside, a tempting prize awaits with deadly high stakes.");
            s9.setPrice(19.99); s9.setRentalPrice(5.99);

            TvSeries s10 = new TvSeries();
            s10.setTitle("The Crown"); s10.setGenre("Drama"); s10.setReleaseYear(2016); s10.setSeasons(6); s10.setAvailable(true);
            s10.setImageUrl("https://image.tmdb.org/t/p/w500/1M876KPjulVwppEpldhdc8V4o68.jpg");
            s10.setBackgroundUrl("https://image.tmdb.org/t/p/original/1Qli5PX0GUGaibmCfWpMVfIznFG.jpg");
            s10.setDescription("Follows the political rivalries and romance of Queen Elizabeth II's reign and the events that shaped the second half of the twentieth century.");
            s10.setPrice(29.99); s10.setRentalPrice(7.99);

            TvSeries s11 = new TvSeries();
            s11.setTitle("Dark"); s11.setGenre("Sci-Fi"); s11.setReleaseYear(2017); s11.setSeasons(3); s11.setAvailable(true);
            s11.setImageUrl("https://image.tmdb.org/t/p/w500/apbrbWs8M9lyOpJYU5WXrpFbk1Z.jpg");
            s11.setBackgroundUrl("https://image.tmdb.org/t/p/original/3lBDg3i6nn5R2NKFCJ6oKyUo2N5.jpg");
            s11.setDescription("A family saga with a supernatural twist, set in a German town, where the disappearance of two young children exposes the relationships among four families.");
            s11.setPrice(19.99); s11.setRentalPrice(5.99);

            TvSeries s12 = new TvSeries();
            s12.setTitle("House of the Dragon"); s12.setGenre("Fantasy"); s12.setReleaseYear(2022); s12.setSeasons(2); s12.setAvailable(true);
            s12.setImageUrl("https://image.tmdb.org/t/p/w500/z2yahl2uefxDCl0nogcRBstwruJ.jpg");
            s12.setBackgroundUrl("https://image.tmdb.org/t/p/original/etj8E2o0Bud0HkONVQPjyCkIvpv.jpg");
            s12.setDescription("The story of the Targaryen civil war that took place about 200 years before events portrayed in Game of Thrones.");
            s12.setPrice(24.99); s12.setRentalPrice(6.99);

            TvSeries s13 = new TvSeries();
            s13.setTitle("Stranger Things"); s13.setGenre("Sci-Fi"); s13.setReleaseYear(2016); s13.setSeasons(4); s13.setAvailable(true);
            s13.setImageUrl("https://image.tmdb.org/t/p/w500/49WJfeN0moxb9IPfGn8mG109N30.jpg");
            s13.setBackgroundUrl("https://image.tmdb.org/t/p/original/56v2KjBlU4XaM92Gj491A25b1k.jpg");
            s13.setDescription("When a young boy vanishes, a small town uncovers a mystery involving secret experiments, terrifying supernatural forces and one strange little girl.");
            s13.setPrice(24.99); s13.setRentalPrice(6.99);

            TvSeries s14 = new TvSeries();
            s14.setTitle("The Boys"); s14.setGenre("Action"); s14.setReleaseYear(2019); s14.setSeasons(4); s14.setAvailable(true);
            s14.setImageUrl("https://image.tmdb.org/t/p/w500/stTEycfG9928HYGEISBFaG1ngjM.jpg");
            s14.setBackgroundUrl("https://image.tmdb.org/t/p/original/7PR8ArAJpifZ1jxPFJbhHOPLq8X.jpg");
            s14.setDescription("A group of vigilantes set out to take down corrupt superheroes who abuse their superpowers for personal gain.");
            s14.setPrice(19.99); s14.setRentalPrice(5.99);

            TvSeries s15 = new TvSeries();
            s15.setTitle("Arcane"); s15.setGenre("Animation"); s15.setReleaseYear(2021); s15.setSeasons(2); s15.setAvailable(true);
            s15.setImageUrl("https://image.tmdb.org/t/p/w500/fqldf2t8ztc9aiwn3k6mlX3tvRT.jpg");
            s15.setBackgroundUrl("https://image.tmdb.org/t/p/original/rkB4LyikXHEMoItXjx4jWRDcuYE.jpg");
            s15.setDescription("Set in utopian Piltover and the oppressed underground of Zaun, the story follows the origins of two iconic League of Legends champions and the power that will tear them apart.");
            s15.setPrice(19.99); s15.setRentalPrice(5.99);

            tvSeriesRepository.saveAll(Arrays.asList(s1, s2, s3, s4, s5, s6, s7, s8, s9, s10, s11, s12, s13, s14, s15));
        }
    }
}
