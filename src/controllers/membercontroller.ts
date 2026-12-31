import { Request, Response } from "express";
import { T } from "../libs/types/common";
import MemberService from "../modules/Member.service";
import { MemberType } from "../libs/enums/member.enum";
import { LoginInput, Member, MemberInput } from "../libs/types/member";
import Errors from "../libs/Errors";

const memberService = new MemberService()

const memberController: T = {};
memberController.signup = async (req: Request, res: Response) => {
    try {
        
    console.log("signup");
    const input: MemberInput = req.body,
        result: Member = await memberService.signup(input);
//TODO: TOKEN AUTHENTICATION
        res.json({member: result})}
    catch (err) {
        console.log("Error, signup:", err)
        if(err instanceof Errors) res.status(err.code).json(err);
        else res.status(Errors.standard.Code)
        .json(Errors.standard.Message);
    }
};

memberController.login = async (req: Request, res: Response) => {
    try {
    console.log("login");
    const input: LoginInput = req.body, 
        result = await memberService.login(input);
//TODO: TOKEN AUTHENTICATION
        res.json({member: result})
    
    }
    catch (err) {
        console.log("Error, login:", err)
        res.send(err);
    }
};

export default memberController;