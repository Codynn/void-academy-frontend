import { IoBulbOutline } from "react-icons/io5";
import * as CueType from "./Extra_Cues";
import { Dispatch, SetStateAction } from "react";

export function ExtraCues({
  id,
  data,
  setAnswerData,
  index,
}: {
  id: string;
  data: any;
  setAnswerData?: Dispatch<SetStateAction<any>>;
  index: number;
}) {
  switch (data.cueType) {
    case "Tips and tricks":
      return <CueType.Tips data={data} index={index}/>;
    case "DID you know???":
      return Boolean(setAnswerData) && <CueType.DidYouKnow data={data} index={index}  />;
    case "Stamp":
      return <CueType.Stamp data={data} setAnswerData={setAnswerData} index={index}  />;
    case "GiftBox":
      return <CueType.GiftBox data={data} index={index} />;
    case "Magnifier":
      return <CueType.Magnifier data={data} index={index} />;
    case "Clown":
      return <CueType.Clown data={data} index={index} />;
    case "MagicHat":
      return <CueType.MagicHat data={data} index={index} />;
    case "Hint":
      return <CueType.Hint data={data} index={index} />;

    case "GiftBox":
      return <CueType.GiftBox data={data} index={index} />;

    case "Bulb":
      return <CueType.Bulb data={data} index={index} />;

    case "Anchor":
      return <CueType.Anchor data={data} index={index} />;
    case "MythBusters":
      return <CueType.MythBuster data={data} index={index} />;
    default:
      return (
        <div className="flex my-8 flex-col gap-1 text-[#FFFFFF] items-center w-10/12 mx-auto bg-[#568fff] py-2 px-5 rounded-2xl">
          <div className="font-normal flex items-center gap-3">
            <IoBulbOutline />
            <h1 className="">{data?.cueType}</h1>
          </div>
          <p>{data?.cueInfo}</p>
        </div>
      );
  }
}

// extraacues data {cueType: 'Tips and tricks', cueImage: '', cueInfo: 'Lorem ipsum dolor, sit amet consectetur adipisicin…ccusantium quod veritatis recusandae saepe totam.'}
// ExtraCues.tsx:4 extraacues data {cueType: 'Tips and tricks', cueImage: '', cueInfo: 'Lorem ipsum dolor, sit amet consectetur adipisicin…ccusantium quod veritatis recusandae saepe totam.'}
// ExtraCues.tsx:4 extraacues data {cueType: 'Fact', cueImage: '', cueInfo: 'Lorem ipsum dolor, sit amet consectetur adipisicin…ccusantium quod veritatis recusandae saepe totam.'}
// ExtraCues.tsx:4 extraacues data {cueType: 'Fact', cueImage: '', cueInfo: 'Lorem ipsum dolor, sit amet consectetur adipisicin…ccusantium quod veritatis recusandae saepe totam.'}
// ExtraCues.tsx:4 extraacues data {cueType: 'MythBusters', cueImage: '', cueInfo: 'Lorem ipsum dolor, sit amet consectetur adipisicin…ccusantium quod veritatis recusandae saepe totam.'}
// ExtraCues.tsx:4 extraacues data {cueType: 'MythBusters', cueImage: '', cueInfo: 'Lorem ipsum dolor, sit amet consectetur adipisicin…ccusantium quod veritatis recusandae saepe totam.'}
// "DID you know???"
