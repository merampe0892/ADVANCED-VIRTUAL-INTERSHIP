import AirFileText from "@/components/AirFileText";
import Navbar from "../components/Navbar";
import AirFillBulb from "@/components/AirFillBulb";
import AirFillAudio from "@/components/AirFillAudio";
import BiCrown from "@/components/BiCrown";
import BsStarFill from "@/components/BsStarFill";
import BsStarHalf from "@/components/BsStarHalf";
import RiLeafLine from "@/components/RiLeafLine";
import Modal from "@/components/Modal";
// import React, { useState, FormEvent } from "react";

export default function Home() {
  // interface AuthModalProps {
  // onClose?: () => void;
  // onGuestLogin?: () => void;
  // onGoogleLogin?: () => void;
  // onEmailLogin?: (email: string, password: string) => void;
  // onSwitchMode?: () => void;
  // onForgotPassword?: () => void;
  // }

  // export default function AuthModal({
  //   onClose,
  //   onGuestLogin,
  //   onGoogleLogin,
  //   onEmailLogin,
  //   onSwitchMode,
  //   onForgotPassword,
  // }: AuthModalProps) {
  //   const [email, setEmail] = useState<string>("");
  //   const [password, setPassword] = useState<string>("");

  //   const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
  //     e.preventDefault();
  //     onEmailLogin?.(email, password);
  //   };

  return (
    <div className="flex flex-col min-h-screen w-full">
      <Modal />
      <Navbar />
      <section id="landing">
        <div className="py-10 w-full">
          <div className="max-w-[1070px] w-full mx-auto px-6">
            <div className="flex">
              <div className="w-full">
                <div className="text-[#032b41] text-[40px] font-bold mb-6 leading-none">
                  Gain more knowledge <br />
                  in less time
                </div>
                <div className="text-[394547] text-xl font-light mb-6 leading-normal">
                  Great summaries for busy people,
                  <br />
                  individuals who barely have time to read,
                  <br />
                  and even people who don’t like to read.
                </div>
                <button
                  className="max-w-75 items-center justify-center !bg-[#2bd97c] text-[#032b41] w-full h-10 rounded text-base transition-colors duration-200 min-w-45 
                hover:enabled:bg-[#20ba68] active:translate-y-px"
                >
                  Login
                </button>
              </div>
              <figure className="w-full flex justify-end">
                <img
                  className="w-full h-full max-w-[400px] "
                  src="../../landing1.png"
                  alt="landing"
                />
              </figure>
            </div>
          </div>
        </div>
      </section>
      <section id="features">
        <div className="py-10 w-full">
          <div className="max-w-[1070px] w-full mx-auto px-6">
            <div className="text-[32px] text-center font-bold text-[#032b41] mb-8">
              Understand books in few minutes
            </div>
            <div className="grid grid-cols-3 gap-10 mb-24">
              <div className="flex flex-col align-center text-center">
                <div className="flex justify-center mb-2 text-[#032b41]">
                  <AirFileText />
                </div>
                <div className="text-2xl text-[#032b41] mb-4 font-semibold">
                  Read or listen
                </div>
                <div className="text-lg text-[#032b41] font-light">
                  Save time by getting the core ideas from the best books.
                </div>
              </div>
              <div className="flex flex-col align-center text-center">
                <div className="flex justify-center mb-2 text-[#032b41]">
                  <AirFillBulb />
                </div>
                <div className="text-2xl text-[#032b41] mb-4 font-semibold">
                  Find your next read
                </div>
                <div className="text-lg text-[#032b41] font-light">
                  Explore book lists and personalized recommendations.
                </div>
              </div>
              <div className="flex flex-col align-center text-center">
                <div className="flex justify-center mb-2 text-[#032b41]">
                  <AirFillAudio />
                </div>
                <div className="text-2xl text-[#032b41] mb-4 font-semibold">
                  Briefcasts
                </div>
                <div className="text-lg text-[#032b41] font-light">
                  Gain valuable insights from briefcasts
                </div>
              </div>
            </div>
            <div className="flex gap-20 mb-24">
              <div className="w-full flex flex-col justify-center">
                <div className="text-[32px]/9 text-[#6b757b] font-semibold mb-4">
                  Enhance your knowledge
                </div>
                <div className="text-[32px]/9 text-[#6b757b] font-semibold mb-4">
                  Achieve greater success
                </div>
                <div className="text-[32px]/9 text-[#6b757b] font-semibold mb-4">
                  Improve your health
                </div>
                <div className="text-[32px]/9 text-[#6b757b] font-semibold mb-4">
                  Develop better parenting skills
                </div>
                <div className="text-[32px]/9 text-[#6b757b] font-semibold mb-4">
                  Increase happiness
                </div>
                <div className="text-[32px]/9 text-[#6b757b] font-semibold last:mb-0">
                  Be the best version of yourself!
                </div>
              </div>
              <div className="w-full flex flex-col justify-center gap-6 py-10 px-6 bg-[#f1f6f4]">
                <div className="flex gap-4">
                  <div className="text-[#0365f2] text-xl font-extrabold mt-1">
                    93%
                  </div>
                  <div className="text-xl font-normal text-[#394547]">
                    of Summarist members <b>significantly increase</b> reading
                    frequency.
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="text-[#0365f2] text-xl font-extrabold mt-1">
                    96%
                  </div>
                  <div className="text-xl font-normal text-[#394547]">
                    of Summarist members <b>establish better</b> habits.
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="text-[#0365f2] text-xl font-extrabold mt-1">
                    90%
                  </div>
                  <div className="text-xl font-normal text-[#394547]">
                    have made <b>significant positive</b> change to their lives.
                  </div>
                </div>
              </div>
            </div>
            <div className="flex gap-20">
              <div className="w-full flex flex-col justify-center gap-6 py-10 px-6 bg-[#f1f6f4] items-end">
                <div className="flex gap-4">
                  <div className="text-[#0365f2] text-xl font-extrabold mt-1">
                    91%
                  </div>
                  <div className="text-xl font-normal text-[#394547]">
                    of Summarist members <b>report feeling more productive</b>
                    after incorporating the service into their daily routine.
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="text-[#0365f2] text-xl font-extrabold mt-1">
                    94%
                  </div>
                  <div className="text-xl font-normal text-[#394547]">
                    of Summarist members have <b>noticed an improvement</b> in
                    their overall comprehension and retention of information.
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="text-[#0365f2] text-xl font-extrabold mt-1">
                    88%
                  </div>
                  <div className="text-xl font-normal text-[#394547]">
                    of Summarist members <b>feel more informed</b> about current
                    events and industry trends since using the platform.
                  </div>
                </div>
              </div>
              <div className="w-full flex flex-col justify-center items-end">
                <div className="text-[32px]/9 text-[#6b757b] font-semibold mb-4">
                  Expand your learning
                </div>
                <div className="text-[32px]/9 text-[#6b757b] font-semibold mb-4">
                  Accomplish your goals
                </div>
                <div className="text-[32px]/9 text-[#6b757b] font-semibold mb-4">
                  Strengthen your vitality
                </div>
                <div className="text-[32px]/9 text-[#6b757b] font-semibold mb-4">
                  Become a better caregiver
                </div>
                <div className="text-[32px]/9 text-[#6b757b] font-semibold mb-4">
                  Improve your mood
                </div>
                <div className="text-[32px]/9 text-[#6b757b] font-semibold mb-4">
                  Maximize your abilities
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section id="reviews">
        <div className="max-w-267.5 w-full mx-auto px-6">
          <div className="py-10 w-full">
            <div className="text-[32px] text-[#032b41] text-center mb-8 font-bold tracking-tighter">
              What our members say
            </div>
            <div className="max-w-[600px] mx-auto">
              <div className="bg-[#fff3d7] p-4 mb-8 rounded font-light">
                <div className="text-[#032b41] flex gap-2 mb-2">
                  <div>Hanna M.</div>
                  <div className="flex">
                    <BsStarFill />
                  </div>
                </div>
                <div className="text-[#394547] tracking-[0.3px] leading-[1.4]">
                  This app has been a <b>game-changer</b> for me! It's saved me
                  so much time and effort in reading and comprehending books.
                  Highly recommend it to all book lovers.
                </div>
              </div>
              <div className="bg-[#fff3d7] p-4 mb-8 rounded font-light">
                <div className="text-[#032b41] flex gap-2 mb-2">
                  <div>David B.</div>
                  <div className="flex">
                    <BsStarFill />
                  </div>
                </div>
                <div className="text-[#394547] tracking-[0.3px] leading-[1.4]">
                  I love this app! It provides
                  <b>concise and accurate summaries</b> of books in a way that
                  is easy to understand. It's also very user-friendly and
                  intuitive.
                </div>
              </div>
              <div className="bg-[#fff3d7] p-4 mb-8 rounded font-light">
                <div className="text-[#032b41] flex gap-2 mb-2">
                  <div>Nathan S.</div>
                  <div className="flex">
                    <BsStarFill />
                  </div>
                </div>
                <div className="text-[#394547] tracking-[0.3px] leading-[1.4]">
                  This app is a great way to get the main takeaways from a book
                  without having to read the entire thing.
                  <b>The summaries are well-written and informative.</b>
                  Definitely worth downloading.
                </div>
              </div>
              <div className="bg-[#fff3d7] p-4 mb-8 rounded font-light">
                <div className="text-[#032b41] flex gap-2 mb-2">
                  <div>Ryan R.</div>
                  <div className="flex">
                    <BsStarFill />
                  </div>
                </div>
                <div className="text-[#394547] tracking-[0.3px] leading-[1.4]">
                  If you're a busy person who
                  <b>loves reading but doesn't have the time</b> to read every
                  book in full, this app is for you! The summaries are thorough
                  and provide a great overview of the book's content.
                </div>
              </div>
            </div>
            <div className="flex justify-center">
              <button className="justify-center items-center max-w-75 !bg-[#2bd97c] flex text-[#03b41] w-full h-10 radius-sm text-base">
                Login
              </button>
            </div>
          </div>
        </div>
      </section>
      <section id="numbers">
        <div className="py-10 w-full">
          <div className="max-w-[1070px] w-full mx-auto px-6">
            <div className="text-[32px] text-[#032b41] text-center mb-8 font-bold">
              Start growing with Summarist now
            </div>
            <div className="grid grid-cols-3 gap-10">
              <div className="bg-[#d7e9ff] flex flex-col items-center text-center p-6 pb-10 rounded-xl">
                <div className="flex items-center h-12 gap-1">
                  <BiCrown />
                </div>
                <div className="text-[40px] text-[#032b41] font-bold mb-4">
                  3 Million
                </div>
                <div className="text-[#394547] font-light">
                  Downloads on all platforms
                </div>
              </div>
              <div className="bg-[#d7e9ff] flex flex-col items-center text-center p-6 pb-10 rounded-xl">
                <div className="flex items-center h-12 gap-1">
                  <BsStarFill />
                  <BsStarHalf />
                </div>
                <div className="text-[40px] text-[#032b41] font-bold mb-4">
                  4.5 Stars
                </div>
                <div className="text-[#394547] font-light">
                  Average ratings on iOS and Google Play
                </div>
              </div>
              <div className="bg-[#d7e9ff] flex flex-col items-center text-center p-6 pb-10 rounded-xl">
                <div className="flex items-center h-12 gap-1">
                  <RiLeafLine />
                </div>
                <div className="text-[40px] text-[#032b41] font-bold mb-4">
                  97%
                </div>
                <div className="text-[#394547] font-light">
                  Of Summarist members create a better reading habit
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="bg-[#f1f6f4]">
        <div className="py-10 w-full">
          <div className="max-w-[1070px] w-full mx-auto px-6">
            <div className="relative flex justify-between text-sm mt-8 mx-auto mb-16">
              <div className="z-1">
                <div className="font-bold mb-4 text-lg text-[#032b41]">
                  Actions
                </div>
                <div>
                  <div className="mb-3 leading-none">
                    <a className="text-[#294547] text-sm/leading cursor-not-allowed">
                      Summarist Magazine
                    </a>
                  </div>
                  <div className="mb-3 leading-none">
                    <a className="text-[#294547] text-sm/leading cursor-not-allowed">
                      Cancel Subscription
                    </a>
                  </div>
                  <div className="mb-3 leading-none">
                    <a className="text-[#294547] text-sm/leading cursor-not-allowed">
                      Help
                    </a>
                  </div>
                  <div className="leading-none">
                    <a className="text-[#294547] text-sm/leading cursor-not-allowed">
                      Contact us
                    </a>
                  </div>
                </div>
              </div>
              <div className="z-1">
                <div className="font-bold mb-4 text-lg text-[#032b41]">
                  Useful Links
                </div>
                <div>
                  <div className="mb-3 leading-none">
                    <a className="text-[#294547] text-sm/leading cursor-not-allowed">
                      Pricing
                    </a>
                  </div>
                  <div className="mb-3 leading-none">
                    <a className="text-[#294547] text-sm/leading cursor-not-allowed">
                      Summarist Business
                    </a>
                  </div>
                  <div className="mb-3 leading-none">
                    <a className="text-[#294547] text-sm/leading cursor-not-allowed">
                      Gift Cards
                    </a>
                  </div>
                  <div className="leading-none">
                    <a className="text-[#294547] text-sm/leading cursor-not-allowed">
                      Authors & Publishers
                    </a>
                  </div>
                </div>
              </div>
              <div className="z-1">
                <div className="font-bold mb-4 text-lg text-[#032b41]">
                  Company
                </div>
                <div>
                  <div className="mb-3 leading-none">
                    <a className="text-[#294547] text-sm/leading cursor-not-allowed">
                      About
                    </a>
                  </div>
                  <div className="mb-3 leading-none">
                    <a className="text-[#294547] text-sm/leading cursor-not-allowed">
                      Careers
                    </a>
                  </div>
                  <div className="mb-3 leading-none">
                    <a className="text-[#294547] text-sm/leading cursor-not-allowed">
                      Partners
                    </a>
                  </div>
                  <div className="leading-none">
                    <a className="text-[#294547] text-sm/leading cursor-not-allowed">
                      Code of Conduct
                    </a>
                  </div>
                </div>
              </div>
              <div className="z-1">
                <div className="font-bold mb-4 text-lg text-[#032b41]">
                  Other
                </div>
                <div>
                  <div className="mb-3 leading-none">
                    <a className="text-[#294547] text-sm/leading cursor-not-allowed">
                      Sitemap
                    </a>
                  </div>
                  <div className="mb-3 leading-none">
                    <a className="text-[#294547] text-sm/leading cursor-not-allowed">
                      Legal Notice
                    </a>
                  </div>
                  <div className="mb-3 leading-none">
                    <a className="text-[#294547] text-sm/leading cursor-not-allowed">
                      Terms of Service
                    </a>
                  </div>
                  <div className="leading-none">
                    <a className="text-[#294547] text-sm/leading cursor-not-allowed">
                      Privacy Policies
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex justify-center align-center">
              <div className="text-[#032b41] font-semibold">
                Copyright &copy; 2023 Summarist.
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
